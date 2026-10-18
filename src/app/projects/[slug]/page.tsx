import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="portfolio-layout page-main">
      <Link className="back-link" href="/projects">
        ← All projects
      </Link>
      <header className="page-hero">
        <p className="eyebrow">
          {project.index} · {project.role}
        </p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <div className="hero-actions">
          <a
            className="action-button action-button--solid"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            View Project ↗
          </a>
          <Link className="action-button" href="/projects">
            All projects
          </Link>
        </div>
      </header>
      <div className="case-meta">
        <span>Year {project.year}</span>
        <span>{project.role}</span>
        <span>{project.tags.join(" · ")}</span>
      </div>
      <section className="case-block prose">
        <h2>Overview</h2>
        <p>{project.overview}</p>
        <p>{project.impact}</p>
      </section>
      <section className="case-block">
        <h2>Site structure</h2>
        <ol className="structure-rail">
          {project.structure.map((page) => (
            <li key={page}>{page}</li>
          ))}
        </ol>
      </section>
      <section className="case-block prose">
        <h2>Visual style</h2>
        <p>{project.style}</p>
      </section>
      <section className="case-block">
        <h2>Responsibilities</h2>
        <ul className="detail-list">
          {project.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="case-block">
        <h2>Approach</h2>
        <ul className="detail-list">
          {project.approach.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <div className="hero-actions">
        <a
          className="action-button action-button--solid"
          href={project.url}
          target="_blank"
          rel="noreferrer"
        >
          View Project ↗
        </a>
        <Link className="action-button" href="/#contact">
          Start a Project
        </Link>
      </div>
    </main>
  );
}
