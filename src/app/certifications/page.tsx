import type { Metadata } from "next";
import { certifications } from "@/content/site";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Areas of expertise behind Lucas Maestre Dawson’s software work.",
};

export default function CertificationsPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Expertise</p>
        <h1>Disciplines, practiced daily.</h1>
        <p>Areas of expertise built across more than six years of production software.</p>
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
