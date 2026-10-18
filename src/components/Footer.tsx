import Link from "next/link";
import { nav, profile } from "@/content/site";
import { siteHref } from "@/lib/siteHref";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div>
            <Link className="site-footer__name" href="/">
              {profile.name}
            </Link>
            <p className="site-footer__tagline">{profile.role}</p>
          </div>
          <a className="action-button" href={siteHref("/#contact")}>
            Start a Project
          </a>
        </div>
        <nav className="site-footer__nav" aria-label="Footer">
          {nav.map((item) =>
            item.href.startsWith("/#") ? (
              <a key={item.label} href={siteHref(item.href)}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
          <Link href="/about">About</Link>
        </nav>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>{profile.location}</span>
          <span>Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
