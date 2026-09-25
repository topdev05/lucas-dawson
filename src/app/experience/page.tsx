import type { Metadata } from "next";
import Link from "next/link";
import { experience } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description: "Eight years of software practice in Colombia, from foundations to product engineering.",
};

export default function ExperiencePage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Experience</p>
        <h1>A practice, not a pile of tools.</h1>
        <p>
          More than eight years building software in Colombia. The timeline is three chapters of the same career:
          foundations, full-stack delivery, and product engineering.
        </p>
      </header>
      <div className="timeline-layout">
        {experience.map((item) => (
          <article className="timeline-item" key={item.period}>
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
