import { siteHref } from "@/lib/siteHref";

export const profile = {
  name: "Lucas Maestre Dauson",
  role: "Software Engineer · Product Developer",
  location: "Colombia",
  yearsLabel: "8+",
  portrait: siteHref("/portrait.jpg"),
  portraitAlt:
    "Professional studio portrait of Lucas Maestre Dauson in a black suit",
  summary:
    "Software engineer and product developer with more than eight years building full-stack applications, product systems, and software that stays reliable after launch.",
  about: [
    "Lucas Maestre Dauson is a software engineer and product developer based in Colombia. For more than eight years he has taken products from a rough idea to software people can actually use: the interface, the services behind it, and the data that keeps the system honest.",
    "His foundation is a five-year university program in information technology. That academic base still shapes how he designs systems, reasons about data, and keeps software maintainable after launch.",
    "The work is full-stack and product-minded. That means clear architecture, interfaces that stay calm under real use, and releases a team can keep shipping after the first launch.",
    "Colombia is home. Collaboration is often remote, sometimes on site, and held to the same standard either way.",
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Journey" },
  { href: "/highlights", label: "Highlights" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/education", label: "Education" },
  { href: "/achievements", label: "Achievements" },
  { href: "/certifications", label: "Certifications" },
  { href: "/#contact", label: "Contact" },
] as const;

export const marquee = [
  "Software Engineering",
  "Full-Stack Development",
  "Product Engineering",
  "Next.js · React · TypeScript",
  "Node.js · Python",
  "API Design",
  "PostgreSQL",
  "Cloud Architecture",
  "Design Systems",
  "5-Year IT University",
  "Based in Colombia",
  "8+ Years Experience",
] as const;

export type Project = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  impact: string;
  year: string;
  role: "Solo" | "Team";
  url: string;
  tags: string[];
  overview: string;
  responsibilities: string[];
  approach: string[];
  structure: string[];
  style: string;
};

export const projects: Project[] = [
  {
    slug: "strakzat",
    index: "01",
    title: "Strakzat",
    summary:
      "Digital product design studio site with work showcase, expertise, and a clear path from capability to contact.",
    impact: "A studio presence built for conversion and case-study browsing.",
    year: "2024",
    role: "Team",
    url: "https://www.strakzat.com/",
    tags: ["Next.js", "UX/UI", "Design Systems"],
    overview:
      "Strakzat is a digital product design studio based in Rotterdam. The public site presents selected work, services, client stories, and a direct contact path — structured so visitors can move from capability to conversation without friction.",
    responsibilities: [
      "Implement the marketing site structure and interactive sections",
      "Shape responsive layouts for work, expertise, and contact flows",
      "Polish motion, hierarchy, and performance for a studio-grade feel",
    ],
    approach: [
      "Lead with work, then prove capability through services and testimonials.",
      "Keep navigation thin so case studies stay the focus.",
      "Treat contact as a first-class destination, not a footer afterthought.",
    ],
    structure: ["Home", "Work", "Expertise", "About", "Pricing", "Blog", "Contact"],
    style:
      "Bold product-design typography, high-contrast sections, scroll-driven storytelling.",
  },
  {
    slug: "born-digital",
    index: "02",
    title: "Born Digital",
    summary:
      "Digital product studio website covering strategy, design, and technology with a bilingual, work-led portfolio.",
    impact: "Clarity across services and selected client work.",
    year: "2025",
    role: "Team",
    url: "https://www.borndigital.be/",
    tags: ["React", "Design Systems", "Web"],
    overview:
      "Born Digital is a digital product studio that turns complexity into clear product experiences. The site organizes strategy, design, and technology offerings alongside a curated work grid and studio story.",
    responsibilities: [
      "Build and refine the public site experience across key sections",
      "Support work showcase patterns for diverse client projects",
      "Align interface craft with the studio’s clarity-first brand",
    ],
    approach: [
      "Present services as outcomes, not feature dumps.",
      "Let selected work demonstrate range across industries.",
      "Keep language and layout calm enough for enterprise buyers.",
    ],
    structure: ["Home", "About", "Services", "Work", "Blog", "Contact"],
    style:
      "Clean studio aesthetic, strong type hierarchy, spacious project cards.",
  },
  {
    slug: "mile1",
    index: "03",
    title: "Mile1",
    summary:
      "Courier operations product site focused on dispatch, tracking, and a direct path to trial or demo.",
    impact: "Product story and conversion in one coherent funnel.",
    year: "2026",
    role: "Solo",
    url: "https://courierbox.app/",
    tags: ["Next.js", "SaaS", "Product"],
    overview:
      "Mile1 is courier software for small and growing operators. The live product site explains dispatch, driver workflows, customer portals, and pricing — with clear calls to book a demo or start a trial.",
    responsibilities: [
      "Develop the product marketing site and conversion paths",
      "Structure features, audience segments, and pricing for scanability",
      "Wire contact and demo request flows for operator leads",
    ],
    approach: [
      "Speak in operations language: dispatch, drivers, invoices.",
      "Put trial and demo above the fold for mobile operators.",
      "Keep the product story tighter than a generic delivery template.",
    ],
    structure: ["Home", "Features", "Who It’s For", "Pricing", "Contact"],
    style:
      "Product-led SaaS layout, clear CTAs, dashboard-led visuals.",
  },
  {
    slug: "int-designs",
    index: "04",
    title: "Integrated Designs",
    summary:
      "Architectural and engineering firm site with community-focused services, featured projects, and clear regional contact paths.",
    impact: "Prospective clients find expertise and offices without a phone maze.",
    year: "2023",
    role: "Team",
    url: "https://intdesigns.com/",
    tags: ["Web", "Architecture", "CMS"],
    overview:
      "Integrated Designs Inc. is an architectural and engineering firm serving education, business, living, and municipal clients. The public site presents featured work, service areas, and office contacts across Michigan.",
    responsibilities: [
      "Structure service and project storytelling for a multi-discipline firm",
      "Implement responsive layouts for featured work and offerings",
      "Keep location and contact details easy to find on every page",
    ],
    approach: [
      "Lead with community impact, then prove capability by sector.",
      "Keep technical services scannable for busy facilities clients.",
      "Treat regional offices as first-class information, not footnotes.",
    ],
    structure: ["Home", "Projects", "Services", "About", "Contact"],
    style:
      "Clean professional firm aesthetic, project photography, clear service cards.",
  },
  {
    slug: "every-day",
    index: "05",
    title: "Every Day",
    summary:
      "Boutique agency site that positions culture and technology work through case studies and a founder-led studio story.",
    impact: "Brands see relevance, range, and a direct path to collaborate.",
    year: "2024",
    role: "Team",
    url: "https://www.every-day.nl/",
    tags: ["Next.js", "Branding", "Digital"],
    overview:
      "Every Day is a boutique agency bringing brands into contemporary culture and technology. The site showcases client work across campaigns, platforms, and growth engagements, with studio presence across the Netherlands and Portugal.",
    responsibilities: [
      "Build a work-led marketing experience with strong case-study entry points",
      "Support bilingual and multi-hub studio storytelling",
      "Keep conversion paths to contact clear amid rich project content",
    ],
    approach: [
      "Let selected work demonstrate culture × tech range.",
      "Keep the brand voice sharp without drowning navigation.",
      "Make the team and hubs feel present but secondary to outcomes.",
    ],
    structure: ["Home", "Work", "Approach", "Team", "Contact"],
    style:
      "Bold contemporary agency typography, dark/light contrast, project-forward grid.",
  },
  {
    slug: "mla-architecture",
    index: "06",
    title: "MLA Architecture",
    summary:
      "Architecture practice site focused on homes, developments, and place-led projects across London and the Home Counties.",
    impact: "Clients understand the practice before submitting a brief.",
    year: "2023",
    role: "Solo",
    url: "https://mla-architecture.co.uk/",
    tags: ["Web", "Architecture", "Editorial"],
    overview:
      "MLA Architecture & Development is an award-minded practice designing homes and developments in dialogue with culture and place. The site introduces the studio, highlights projects such as Sunderland Road, and invites project briefs.",
    responsibilities: [
      "Craft an editorial architecture presence with strong project photography",
      "Clarify services from bespoke homes to transformations",
      "Provide a simple path to submit a project brief",
    ],
    approach: [
      "Lead with place and craft, then invite collaboration.",
      "Keep copy restrained so buildings stay the hero.",
      "Use one clear CTA for new briefs.",
    ],
    structure: ["Home", "Projects", "Practice", "Services", "Contact"],
    style:
      "Minimal architectural palette, large imagery, quiet typography.",
  },
  {
    slug: "etq-amsterdam",
    index: "07",
    title: "ETQ Amsterdam",
    summary:
      "E-commerce experience for wardrobe essentials — footwear, menswear, and accessories with a refined product-design brand.",
    impact: "Shoppers move from brand story to product with confidence.",
    year: "2024",
    role: "Team",
    url: "https://www.etq-amsterdam.com/",
    tags: ["E-commerce", "Shopify", "Performance"],
    overview:
      "ETQ Amsterdam is a Dutch design brand for wardrobe essentials. The online store presents footwear, menswear, and accessories with a selective brand story, product detail, and shipping/returns clarity for an international audience.",
    responsibilities: [
      "Implement and refine storefront flows for category and product pages",
      "Support brand storytelling alongside commercial conversion",
      "Optimize performance for image-heavy product presentation",
    ],
    approach: [
      "Keep the brand code calm; let materials and product photography speak.",
      "Make cart and returns information easy to find.",
      "Balance editorial landing moments with shoppable grids.",
    ],
    structure: ["Home", "Footwear", "Menswear", "Accessories", "About", "Cart"],
    style:
      "Minimal luxury commerce, restrained type, product-first photography.",
  },
  {
    slug: "sophie-ratner",
    index: "08",
    title: "Sophie Ratner",
    summary:
      "Fine jewelry brand site with collections, craftsmanship story, and a refined path from discovery to purchase.",
    impact: "A boutique brand presence that feels intimate and commercial.",
    year: "2023",
    role: "Solo",
    url: "https://sophieratner.com/",
    tags: ["E-commerce", "Brand", "Web"],
    overview:
      "Sophie Ratner is a fine jewelry brand known for personal, modern pieces. The site presents collections and brand story with a polished retail experience suited to high-consideration purchases.",
    responsibilities: [
      "Shape collection and product presentation for jewelry retail",
      "Support brand narrative alongside purchase and inquiry paths",
      "Keep the experience elegant on mobile and desktop",
    ],
    approach: [
      "Let craft and intimacy lead; commerce follows.",
      "Use photography and whitespace generously.",
      "Reduce friction from collection to cart without breaking the mood.",
    ],
    structure: ["Home", "Collections", "About", "Journal", "Contact"],
    style:
      "Soft luxury palette, editorial product imagery, delicate type hierarchy.",
  },
];

export const highlights = [
  {
    title: "Eight years in production",
    description:
      "More than eight years building software that real people use, from the first version through the years that follow a launch.",
  },
  {
    title: "Based in Colombia",
    description:
      "Colombian engineer working with teams near and far. The standard stays the same whether the work is remote or in the room.",
  },
  {
    title: "Full-stack ownership",
    description:
      "Interface, API, and data treated as one product. The seams between them are part of the design, not an afterthought.",
  },
  {
    title: "Product engineering",
    description:
      "A bias toward software a team can explain, ship, and keep. Architecture is there to make the next release easier.",
  },
] as const;

export const stats = [
  { value: "8+", label: "Years building software" },
  { value: "5 yrs", label: "University IT education" },
  { value: "8", label: "Live client sites" },
  { value: "CO", label: "Based in Colombia" },
] as const;

export const skillGroups = [
  {
    title: "Frontend & Interaction",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Responsive interfaces",
      "Design systems",
    ],
  },
  {
    title: "Systems & Cloud",
    items: [
      "Node.js",
      "Python",
      "PostgreSQL",
      "API design",
      "Cloud deployment",
    ],
  },
  {
    title: "Process & Product",
    items: [
      "Architecture",
      "Product delivery",
      "Performance",
      "Technical writing",
      "Collaboration",
    ],
  },
] as const;

export const services = [
  {
    title: "Interactive product engineering",
    description:
      "Interfaces where the motion, the layout, and the task agree with each other.",
  },
  {
    title: "Platform & architecture",
    description:
      "Systems that stay understandable: services, data, and a path to production.",
  },
  {
    title: "Delivery",
    description:
      "From a scoped idea to a launch, with the maintenance story included.",
  },
] as const;

export const experience = [
  {
    period: "2023 — Present",
    title: "Product engineering",
    place: "Colombia",
    summary:
      "Senior stretch of an eight-year practice: shaping products, owning the stack from interface to data, and leaving systems that a team can keep.",
    points: [
      "Lead the shape of a product before the code spreads",
      "Build full-stack features with a clear release path",
      "Pay attention to performance, structure, and what happens after launch",
    ],
  },
  {
    period: "2020 — 2023",
    title: "Full-stack delivery",
    place: "Colombia",
    summary:
      "Years spent owning features end to end: screens, APIs, and the records behind them, for products that were already in people’s hands.",
    points: [
      "Ship production features across the interface and the server",
      "Connect products to the tools a business already uses",
      "Turn rough operational work into software a team can run",
    ],
  },
  {
    period: "2018 — 2020",
    title: "Foundations",
    place: "Colombia",
    summary:
      "The start of the practice. Learning in production: how an interface, a database, and a release fit together when someone is waiting on the result.",
    points: [
      "Build and maintain web software for real users",
      "Learn the habits that keep a codebase readable",
      "Treat every launch as the beginning of the work, not the end",
    ],
  },
] as const;

export const education = [
  {
    period: "5 years",
    title: "Information Technology",
    place: "University · Colombia",
    summary:
      "A five-year university program focused on information technology: the foundations of software, systems, and data that support the professional practice that followed.",
    points: [
      "Core training across software, systems, and IT fundamentals",
      "Academic grounding for full-stack product work in production",
      "A multi-year path that prepared the move from study into shipping software",
    ],
  },
] as const;

export const journey = [
  {
    year: "Study",
    title: "Five years in IT",
    description:
      "A five-year university program in information technology in Colombia — the academic base behind the engineering work that came next.",
  },
  {
    year: "2018",
    title: "The work begins",
    description:
      "The first years of a practice that now spans more than eight years, building software in Colombia for people who needed it to work.",
  },
  {
    year: "2021",
    title: "Whole products",
    description:
      "The scope widened from pages to products: accounts, data, integrations, and the operational tools around them.",
  },
  {
    year: "2024",
    title: "A senior practice",
    description:
      "Architecture, delivery, and the quiet work of keeping a system healthy after the announcement is over.",
  },
  {
    year: "2026",
    title: "A public home",
    description:
      "This portfolio gathers the practice in one place: the portrait, the work, and a direct way to start a project.",
  },
] as const;

export const achievements = [
  {
    value: "8+",
    label: "Years of professional software work",
    detail:
      "A continuous practice building applications, product systems, and the tools around them.",
  },
  {
    value: "5 yrs",
    label: "University IT education",
    detail:
      "A five-year information technology program that grounded the engineering practice that followed.",
  },
  {
    value: "Colombia",
    label: "Rooted here, working beyond it",
    detail:
      "Based in Colombia, collaborating with teams that need a full-stack engineer who can own a problem through launch.",
  },
  {
    value: "Full stack",
    label: "Interface, service, and data",
    detail:
      "The achievement is not a single layer. It is being able to hold the product together across all three.",
  },
] as const;

export const certifications = [
  {
    title: "Full-stack web engineering",
    detail:
      "Eight-plus years building production interfaces and the services behind them with React, Next.js, and TypeScript.",
  },
  {
    title: "API and data design",
    detail:
      "Professional practice designing APIs and relational data so products can grow without a rewrite.",
  },
  {
    title: "Product delivery",
    detail:
      "Scoping, building, and launching software with the maintenance path included in the plan.",
  },
  {
    title: "Interface systems",
    detail:
      "Design systems, responsive layout, and interaction work held to the same standard as the backend.",
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
