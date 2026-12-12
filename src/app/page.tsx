import { ContactForm } from "@/components/ContactForm";
import { Marquee } from "@/components/Marquee";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import {
  education,
  experience,
  highlights,
  profile,
  projects,
  skillGroups,
  stats,
} from "@/content/site";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="portfolio-root">
      <header className="hero">
        <div className="hero-visual">
          <div className="hero-glow" aria-hidden="true" />
          <Image
            className="hero-portrait"
            src={profile.portrait}
            alt={profile.portraitAlt}
            width={864}
            height={1152}
            priority
          />
          <p className="hero-caption">{profile.location} · Studio portrait</p>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">
            {profile.location} · {profile.yearsLabel} years
          </p>
          <h1 className="hero-title">{profile.name}</h1>
          <p className="hero-subtitle">{profile.summary}</p>
          <div className="hero-actions">
            <a className="action-button action-button--solid" href="#projects">
              Explore Projects
            </a>
            <a className="action-button" href="#contact">
              Start a Project
            </a>
          </div>
        </div>
      </header>

      <Marquee />

      <div className="portfolio-layout">
        <section className="content-section" id="projects">
          <ProjectCarousel projects={projects} />
        </section>

        <section className="content-section" id="highlights">
          <h2 className="section-title">Highlights & Milestones</h2>
          <p className="section-intro">
            Results from more than six years of production software, based in Bogotá, Colombia.
          </p>
          <div className="highlight-grid">
            {highlights.map((item) => (
              <article className="highlight-card" key={item.title}>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" aria-label="Practice markers">
          <div className="stat-grid">
            {stats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="skills">
          <h2 className="section-title">Skills & Capabilities</h2>
          <p className="section-intro">
            Languages, frameworks, data, testing, and architecture used to ship full-stack products.
          </p>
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

        <section className="content-section" id="experience">
          <h2 className="section-title">Experience Timeline</h2>
          <p className="section-intro">
            Full-Stack Software Engineer at ServiceNow and Product Engineer at HubSpot.
          </p>
          <div className="timeline-layout">
            {experience.map((item) => (
              <article className="timeline-item" key={item.period + item.place}>
                <p className="meta">
                  {item.period} · {item.place}
                </p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link className="action-button" href="/experience">
              Full timeline
            </Link>
            <Link className="action-button" href="/education">
              Education
            </Link>
          </div>
        </section>

        <section className="content-section" id="education">
          <h2 className="section-title">Education</h2>
          <p className="section-intro">
            B.S. in Computer Science / Systems Engineering — the academic base behind the work.
          </p>
          <div className="timeline-layout">
            {education.map((item) => (
              <article className="timeline-item" key={item.title}>
                <p className="meta">
                  {item.period} · {item.place}
                </p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link className="action-button" href="/education">
              Full education
            </Link>
            <Link className="action-button" href="/about">
              About
            </Link>
          </div>
        </section>

        <section className="content-section" id="contact">
          <div className="contact-layout">
            <div>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                Start a Project
              </h2>
              <p className="section-intro" style={{ textAlign: "left", marginLeft: 0 }}>
                Ready to build? Share the scope and timeline so we can map the launch together.
              </p>
              <p className="highlight-desc">
                {profile.name} · {profile.role}
                <br />
                {profile.location}
                <br />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <br />
                <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>{profile.phone}</a>
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </div>
    </main>
  );
}
