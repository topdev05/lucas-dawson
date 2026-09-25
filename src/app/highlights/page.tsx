import type { Metadata } from "next";
import Link from "next/link";
import { highlights, stats } from "@/content/site";

export const metadata: Metadata = {
  title: "Highlights",
  description: "Milestones from Lucas Maestre Dauson’s eight-year software practice in Colombia.",
};

export default function HighlightsPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Highlights</p>
        <h1>What the years add up to.</h1>
        <p>The markers of a practice that has stayed in production for more than eight years.</p>
      </header>
      <div className="stat-grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </article>
        ))}
      </div>
      <div className="highlight-grid" style={{ marginTop: "1.5rem" }}>
        {highlights.map((item) => (
          <article className="highlight-card" key={item.title}>
            <h3 className="highlight-title">{item.title}</h3>
            <p className="highlight-desc">{item.description}</p>
          </article>
        ))}
      </div>
      <div className="hero-actions">
        <Link className="action-button" href="/achievements">
          Achievements
        </Link>
        <Link className="action-button" href="/projects">
          Projects
        </Link>
      </div>
    </main>
  );
}
