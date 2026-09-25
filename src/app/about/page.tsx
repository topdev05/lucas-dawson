import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile, services, skillGroups } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: profile.summary,
};

export default function AboutPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">About</p>
        <h1>About & capabilities.</h1>
        <p>{profile.summary}</p>
      </header>
      <div className="split">
        <figure className="portrait-frame">
          <Image src={profile.portrait} alt={profile.portraitAlt} width={864} height={1152} />
        </figure>
        <div className="prose">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="hero-actions">
            <Link className="action-button action-button--solid" href="/#contact">
              Start a Project
            </Link>
            <Link className="action-button" href="/gallery">
              Read the journey
            </Link>
          </div>
        </div>
      </div>
      <section className="content-section">
        <div className="card-grid three">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2 className="section-title">Skills & Capabilities</h2>
        <div className="skills-layout">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
