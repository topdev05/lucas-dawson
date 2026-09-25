import type { Metadata } from "next";
import { certifications } from "@/content/site";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Professional practice areas behind Lucas Maestre Dauson’s software work.",
};

export default function CertificationsPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Certifications</p>
        <h1>Practice, held for eight years.</h1>
        <p>Disciplines practiced across more than eight years of production software.</p>
      </header>
      <div className="card-grid">
        {certifications.map((item) => (
          <article className="cert-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
