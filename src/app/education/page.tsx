import type { Metadata } from "next";
import Link from "next/link";
import { education } from "@/content/site";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Five-year university education in information technology — the academic foundation of Lucas Maestre Dauson’s software practice.",
};

export default function EducationPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Education</p>
        <h1>Five years in information technology.</h1>
        <p>
          A university IT program that shaped how systems are designed, data is handled, and software is kept reliable
          after launch.
        </p>
      </header>
      <div className="timeline-layout">
        {education.map((item) => (
          <article className="timeline-item" key={item.title}>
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
        <Link className="action-button" href="/experience">
          Experience
        </Link>
        <Link className="action-button" href="/#contact">
          Start a Project
        </Link>
      </div>
    </main>
  );
}
