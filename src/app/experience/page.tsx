import type { Metadata } from "next";
import Link from "next/link";
import { engineeringProjects, experience } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Lucas Maestre Dawson: Full-Stack Software Engineer at ServiceNow and Product Engineer at HubSpot.",
};

export default function ExperiencePage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Experience</p>
        <h1>Professional experience.</h1>
        <p>
          More than six years of full-time work delivering end-to-end web applications. Recent roles span full-stack
          engineering at ServiceNow and product engineering at HubSpot.
        </p>
      </header>
      <div className="timeline-layout">
        {experience.map((item) => (
          <article className="timeline-item" key={item.period + item.place}>
            <p className="meta">
              {item.period} · {item.place}
            </p>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <ul className="detail-list">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <section className="content-section">
        <h2 className="section-title">Engineering projects</h2>
        <div className="timeline-layout">
          {engineeringProjects.map((item) => (
            <article className="timeline-item" key={item.title}>
              <p className="meta">{item.role}</p>
              <h3>{item.title}</h3>
              <div className="tag-row">
                {item.stack.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <ul className="detail-list">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <div className="hero-actions">
        <Link className="action-button" href="/projects">
          Explore project work
        </Link>
        <Link className="action-button" href="/education">
          Education
        </Link>
      </div>
    </main>
  );
}
