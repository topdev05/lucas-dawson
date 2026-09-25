"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/content/site";

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollByCard(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".proj-card");
    const width = (card?.offsetWidth ?? 320) + 20;
    track.scrollBy({ left: direction * width, behavior: "smooth" });
  }

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".proj-card");
    const width = (card?.offsetWidth ?? 320) + 20;
    setActive(Math.round(track.scrollLeft / width));
  }

  return (
    <div className="proj-carousel">
      <div className="proj-carousel__header">
        <div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-intro">Scroll horizontally to explore featured client work.</p>
        </div>
        <div className="proj-carousel__controls">
          <button className="proj-carousel__arrow" type="button" aria-label="Previous project" onClick={() => scrollByCard(-1)}>
            ‹
          </button>
          <button className="proj-carousel__arrow" type="button" aria-label="Next project" onClick={() => scrollByCard(1)}>
            ›
          </button>
        </div>
      </div>
      <div className="proj-carousel__track" ref={trackRef} onScroll={onScroll}>
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className={`proj-card${index === active ? " is-active" : ""}`}
          >
            <div className="proj-card__top">
              <span className="proj-card__index">{project.index}</span>
              <span className={`proj-card__badge proj-card__badge--${project.role.toLowerCase()}`}>{project.role}</span>
            </div>
            <h3 className="proj-card__title">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
            <p className="proj-card__summary">{project.summary}</p>
            <p className="proj-card__impact">{project.impact}</p>
            <div className="proj-card__tags">
              {project.tags.map((tag) => (
                <span className="proj-card__tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="proj-card__top proj-card__actions">
              <a
                className="action-button action-button--solid proj-card__live"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                View Project ↗
              </a>
              <span className="proj-card__year">{project.year}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
