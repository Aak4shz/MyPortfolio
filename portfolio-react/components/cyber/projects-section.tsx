import { projects } from "@/lib/portfolio";

export function ProjectsSection() {
  return (
    <section className="portfolio-wrap portfolio-section" id="projects" aria-labelledby="projects-heading">
      <h2 className="portfolio-title text-3xl sm:text-4xl" id="projects-heading">Selected projects</h2>
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {projects.map(({ id, title, summary, tools, source, demo }) => (
          <article className="portfolio-project" id={id} key={id} aria-labelledby={`${id}-heading`}>
            <h3 className="portfolio-title text-xl wrap-anywhere sm:text-2xl" id={`${id}-heading`}>
              {title}
            </h3>
            <p className="mt-3 leading-relaxed">{summary}</p>
            <ul aria-label="Tools" className="portfolio-tools">
              {tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            {(source || demo) && (
              <div className="mt-4 flex flex-wrap gap-x-5">
                {source && <a className="portfolio-text-link" href={source} aria-label={`Source code for ${title}`}>Source code</a>}
                {demo && <a className="portfolio-text-link" href={demo} aria-label={`Demo for ${title}`}>Demo</a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
