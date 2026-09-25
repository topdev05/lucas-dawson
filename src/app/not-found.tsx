import Link from "next/link";

export default function NotFound() {
  return (
    <main className="portfolio-layout page-main">
      <header className="page-hero">
        <p className="eyebrow">404</p>
        <h1>This page is not on the map.</h1>
        <p>The link may be old. The work is still on the home page.</p>
        <div className="hero-actions">
          <Link className="action-button action-button--solid" href="/">
            Back home
          </Link>
        </div>
      </header>
    </main>
  );
}
