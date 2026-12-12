import type { Metadata } from "next";
import { achievements } from "@/content/site";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Measured results from Lucas Maestre Dawson, software engineer in Bogotá, Colombia.",
};

export default function AchievementsPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Achievements</p>
        <h1>Measured by the work that stays.</h1>
        <p>
          The record so far: uptime, speed, and delivery results from ServiceNow and HubSpot, plus platform work that
          holds a product together from the interface through the data.
        </p>
      </header>
      <div className="card-grid">
        {achievements.map((item) => (
          <article className="achievement-card" key={item.label}>
            <span className="stat-value">{item.value}</span>
            <h3>{item.label}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
