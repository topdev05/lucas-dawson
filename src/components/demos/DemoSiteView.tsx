import Link from "next/link";
import type { DemoSite } from "@/content/demos";
import "./demo-site.css";

export function DemoSiteView({ demo }: { demo: DemoSite }) {
  const theme = {
    ["--demo-bg" as string]: demo.theme.bg,
    ["--demo-surface" as string]: demo.theme.surface,
    ["--demo-text" as string]: demo.theme.text,
    ["--demo-muted" as string]: demo.theme.muted,
    ["--demo-accent" as string]: demo.theme.accent,
    ["--demo-accent-text" as string]: demo.theme.accentText,
    ["--demo-border" as string]: demo.theme.border,
    ["--demo-hero" as string]: demo.theme.hero,
    ["--demo-radius" as string]: demo.theme.radius,
    ["--demo-display" as string]: demo.theme.fontDisplay,
  };

  return (
    <div className="demo-site" style={theme}>
      <div className="demo-banner">
        <span>
          Live demo · {demo.name} · fictional small business site
        </span>
        <Link href={`/projects/${demo.slug}`}>← Case study</Link>
      </div>

      <header className="demo-header">
        <div className="demo-brand">
          <strong>{demo.name}</strong>
          <span>{demo.tagline}</span>
        </div>
        <nav className="demo-nav" aria-label={`${demo.name} sections`}>
          {demo.nav.map((item) => {
            const href = `#${slugify(item)}`;
            return (
              <a key={item} href={href}>
                {item}
              </a>
            );
          })}
        </nav>
      </header>

      <section className="demo-hero" id="home">
        <p className="demo-eyebrow">{demo.hero.eyebrow}</p>
        <h1>{demo.hero.title}</h1>
        <p className="demo-lead">{demo.hero.text}</p>
        <div className="demo-actions">
          <a className="demo-btn demo-btn--solid" href={`#${slugify(demo.nav[1] ?? "contact")}`}>
            {demo.hero.primary}
          </a>
          <a className="demo-btn" href={`#${slugify(demo.nav[2] ?? "contact")}`}>
            {demo.hero.secondary}
          </a>
        </div>
        <p className="demo-location">{demo.location}</p>
      </section>

      <section className="demo-features" aria-label="Highlights">
        {demo.features.map((feature) => (
          <article key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>

      {demo.sections.map((section) => (
        <section className="demo-section" id={section.id} key={section.id}>
          <div className="demo-section__intro">
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </div>
          {section.items ? (
            <div className="demo-cards">
              {section.items.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          ) : null}
        </section>
      ))}

      <section className="demo-cta" id="inquire">
        <h2>{demo.cta.title}</h2>
        <p>{demo.cta.text}</p>
        <a className="demo-btn demo-btn--solid" href="#contact">
          {demo.cta.button}
        </a>
      </section>

      <footer className="demo-footer" id="contact">
        <p>{demo.footer}</p>
        <Link href="/projects">Back to portfolio projects</Link>
      </footer>
    </div>
  );
}

function slugify(label: string) {
  const map: Record<string, string> = {
    home: "home",
    specialties: "specialties",
    doctors: "doctors",
    appointments: "appointments",
    insurance: "insurance",
    contact: "contact",
    menu: "menu",
    seasonal: "seasonal",
    location: "location",
    catering: "catering",
    projects: "projects",
    approach: "approach",
    studio: "studio",
    "practice areas": "practice-areas",
    attorneys: "attorneys",
    insights: "insights",
    consultation: "consultation",
    reservations: "reservations",
    "private dining": "private-dining",
    gallery: "gallery",
    courses: "courses",
    levels: "levels",
    teachers: "teachers",
    enroll: "enroll",
    faq: "faq",
    search: "search",
    agents: "agents",
    "sell with us": "sell",
    classes: "classes",
    memberships: "memberships",
    coaches: "coaches",
    trial: "trial",
    services: "services",
    packages: "packages",
    process: "process",
    resources: "resources",
    shop: "shop",
    "care guides": "care",
    visit: "visit",
    coverage: "coverage",
    industries: "industries",
    "get a quote": "quote",
    rooms: "rooms",
    inquire: "inquire",
  };
  return map[label.toLowerCase()] ?? label.toLowerCase().replace(/\s+/g, "-");
}
