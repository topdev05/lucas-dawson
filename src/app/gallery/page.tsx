import type { Metadata } from "next";
import Image from "next/image";
import { journey, profile } from "@/content/site";

export const metadata: Metadata = {
  title: "Journey",
  description: "The path of Lucas Maestre Dauson’s software practice, from the first production years to now.",
};

export default function JourneyPage() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">Journey</p>
        <h1>Eight years, one practice.</h1>
        <p>
          A Colombian software engineer who has spent more than eight years learning in production and staying with the
          work after launch.
        </p>
      </header>
      <div className="split">
        <figure className="portrait-frame">
          <Image src={profile.portrait} alt={profile.portraitAlt} width={864} height={1152} />
        </figure>
        <div className="prose">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="timeline-layout" style={{ marginTop: "2rem" }}>
            {journey.map((item) => (
              <article className="timeline-item" key={item.year}>
                <p className="meta">{item.year}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
