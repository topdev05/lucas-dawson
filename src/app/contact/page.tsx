import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Lucas Maestre Dawson.",
};

export default function ContactPage() {
  return (
    <main className="portfolio-layout page-main">
      <div className="contact-layout" id="contact">
        <header className="page-hero">
          <p className="eyebrow">Contact</p>
          <h1>Start a project.</h1>
          <p>Ready to build? Share the scope and timeline so we can map the launch together.</p>
          <p>
            {profile.name}
            <br />
            {profile.role}
            <br />
            {profile.location}
            <br />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <br />
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>{profile.phone}</a>
          </p>
        </header>
        <ContactForm />
      </div>
    </main>
  );
}
