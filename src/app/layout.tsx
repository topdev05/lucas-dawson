import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { PortfolioShell } from "@/components/PortfolioShell";
import { profile } from "@/content/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://topdev05.github.io/lucas_portfolio",
);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl.origin),
  title: {
    default: `${profile.name} | Portfolio`,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
  icons: {
    icon: profile.portrait,
    apple: profile.portrait,
  },
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description: profile.summary,
    type: "website",
    images: [{ url: profile.portrait, alt: profile.portraitAlt }],
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme")||"dark";var d=document.documentElement;d.classList.remove("light","dark");d.classList.add(t==="light"?"light":"dark");d.style.colorScheme=t==="light"?"light":"dark";}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
