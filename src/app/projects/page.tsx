import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected client website and product work by Lucas Maestre Dauson.",
};

export default function ProjectsPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Projects</p>
        <h1>Selected work.</h1>
        <p>
          Client websites and product experiences shipped in production. Open any live site with View Project.
        </p>
      </header>
      <div className="projects-full-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.slug}>
            <div className="project-header">
              <span className="proj-card__index">{project.index}</span>
              <span className={`proj-card__badge proj-card__badge--${project.role.toLowerCase()}`}>{project.role}</span>
            </div>
            <h2 className="project-title">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h2>
            <p className="project-summary">{project.summary}</p>
            <div className="structure-rail">
              {project.structure.slice(0, 4).map((page) => (
                <span className="tag" key={page}>
                  {page}
                </span>
              ))}
            </div>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="project-header">
              <a
                className="action-button action-button--solid"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                View Project ↗
              </a>
              <span className="proj-card__year">{project.year}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
