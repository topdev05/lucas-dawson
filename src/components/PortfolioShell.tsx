"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLiveSite = pathname.startsWith("/sites");

  if (isLiveSite) {
    return <>{children}</>;
  }

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Nav />
      <div className="site-shell" id="content">
        {children}
      </div>
      <Footer />
    </>
  );
}
