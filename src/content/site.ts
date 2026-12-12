import { siteHref } from "@/lib/siteHref";

export const profile = {
  name: "Lucas Maestre Dawson",
  role: "Software Engineer · Product Engineer",
  location: "Bogotá, Colombia",
  yearsLabel: "6+",
  email: "maestrelucas2026@gmail.com",
  phone: "+57 312-560-3670",
  portrait: siteHref("/portrait.jpg"),
  portraitAlt:
    "Professional studio portrait of Lucas Maestre Dawson in a black suit",
  summary:
    "Software engineer with 6+ years of high-intensity, full-time experience delivering end-to-end web applications and digital products. Combines full-stack engineering with product strategy, user experience, architecture, and business optimization.",
  about: [
    "Lucas Maestre Dawson is a software engineer based in Bogotá, Colombia, with more than six years of full-time experience delivering end-to-end web applications and digital products.",
    "He combines full-stack engineering expertise with product strategy, user experience, architecture, and business optimization. He builds scalable applications, designs APIs, improves performance and reliability, and uses AI-assisted workflows to accelerate development while keeping technical decisions aligned with product outcomes.",
    "Recent work includes full-stack engineering at ServiceNow and product engineering at HubSpot: TypeScript, Next.js, Node.js, PostgreSQL, React, FastAPI, and AWS, shipped with automated tests and continuous delivery.",
    "His foundation is a university degree in Computer Science / Systems Engineering, which still shapes how he designs systems, reasons about data, and keeps software maintainable after launch.",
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
  { href: "/certifications", label: "Expertise" },
  { href: "/#contact", label: "Contact" },
] as const;

export const marquee = [
  "Software Engineering",
  "Full-Stack Development",
  "Product Engineering",
  "Next.js · React · TypeScript",
  "Node.js · NestJS · FastAPI",
  "REST · GraphQL · WebSockets",
  "PostgreSQL · Redis · Prisma",
  "AWS · Serverless · Microservices",
  "AI-Assisted Workflows",
  "B.S. Computer Science / Systems Engineering",
  "Based in Bogotá, Colombia",
  "6+ Years Experience",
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
  {
    slug: "analytis",
    index: "09",
    title: "Analytis",
    summary:
      "Data analytics consultancy site for the Microsoft data stack, with interactive dashboard previews for Power BI, Fabric, Power Automate, and Power Apps.",
    impact: "Complex data services explained through before-and-after product visuals.",
    year: "2026",
    role: "Team",
    url: "https://analytis.com/",
    tags: ["Next.js", "Data Viz", "Consulting"],
    overview:
      "Analytis is a data analytics consultancy for Power BI, Fabric, Copilot, Power Apps, and Power Automate. The site turns abstract services into live, animated before-and-after demos, then walks visitors through a seven-stage delivery pipeline, client results, and a booking path.",
    responsibilities: [
      "Build the interactive dashboard and before/after service demos",
      "Structure the delivery pipeline, industries, and certifications sections",
      "Wire the consultation booking and contact paths",
    ],
    approach: [
      "Show the outcome (a live dashboard) before explaining the method.",
      "Break a technical engagement into stages a buyer can scan.",
      "Keep one clear call to action: book a call.",
    ],
    structure: ["Home", "Services", "Pipeline", "Industries", "Certifications", "FAQ", "Contact"],
    style:
      "Data-forward product aesthetic, animated charts, clean consultancy typography.",
  },
  {
    slug: "weltra-crm",
    index: "10",
    title: "Weltra CRM",
    summary:
      "Marketing site for a WhatsApp CRM and sales system, with shared inbox, pipeline, broadcast, and automation demos in English and Arabic.",
    impact: "A SaaS product story that moves visitors from demo to a free trial.",
    year: "2026",
    role: "Team",
    url: "https://weltracrm.com/",
    tags: ["Next.js", "SaaS", "i18n / RTL"],
    overview:
      "Weltra CRM is a WhatsApp CRM for growing sales teams, built on the official WhatsApp Business Platform. The site shows the product in action with an inbox and pipeline demo, industry-specific use cases, pricing, setup steps, and FAQs, with Arabic and English support.",
    responsibilities: [
      "Build the product demo sections: inbox, pipeline, and broadcasts",
      "Implement pricing, plan toggle, and trial calls to action",
      "Support right-to-left Arabic content alongside English",
    ],
    approach: [
      "Lead with the product UI so the value is visible immediately.",
      "Speak to each industry’s workflow: real estate, clinics, e-commerce, travel.",
      "Make the free trial the single primary path.",
    ],
    structure: ["Home", "Industries", "Features", "How it works", "Pricing", "FAQ", "Contact"],
    style:
      "Modern SaaS layout, product-led visuals, clear pricing and trial calls to action.",
  },
  {
    slug: "crownkonsult",
    index: "11",
    title: "Crownkonsult",
    summary:
      "Consultancy site for AI automation and CRM setup for small businesses in Wales, built around a clear four-step method.",
    impact: "A service business explained simply, with a free consultation as the goal.",
    year: "2025",
    role: "Team",
    url: "https://crownkonsult.co.uk/",
    tags: ["WordPress", "Consulting", "Lead Gen"],
    overview:
      "Crownkonsult helps small businesses turn manual operations into structured, insight-led systems through CRM, automation, and reporting. The site presents its services, a Discover, Design, Deliver, Develop method, testimonials, a blog, and a free consultation request.",
    responsibilities: [
      "Structure services and the four-step method for quick scanning",
      "Build the consultation and contact paths",
      "Set up the blog and FAQ content sections",
    ],
    approach: [
      "Explain the method in four short steps.",
      "Answer common questions before they become objections.",
      "Make the free 30-minute consultation easy to book.",
    ],
    structure: ["Home", "Services", "How we work", "Blog", "FAQ", "Contact"],
    style:
      "Professional consultancy look, clear step layout, trust-building testimonials.",
  },
  {
    slug: "cis-agency",
    index: "12",
    title: "CIS Agency",
    summary:
      "Web design and marketing agency site in Michigan, featuring Wix development, templates, branding, social media, and featured client projects.",
    impact: "Agency credibility through portfolio, numbers, and services in one page.",
    year: "2024",
    role: "Team",
    url: "https://www.wearecis.com/",
    tags: ["Wix", "Agency", "Branding"],
    overview:
      "CIS Agency is a Wix-focused web design agency serving small businesses, with services across website design, templates, branding, social media, graphic design, and online advertising. The site pairs featured projects and client reviews with clear contact details for its Michigan and Texas offices.",
    responsibilities: [
      "Present services and featured client projects",
      "Highlight proof points such as clients, templates, and reviews",
      "Provide clear contact paths for both office locations",
    ],
    approach: [
      "Lead with the offer, then prove it with client work.",
      "Keep services scannable for busy small-business owners.",
      "Make every office easy to contact.",
    ],
    structure: ["Home", "Services", "Featured Projects", "Reviews", "Contact"],
    style:
      "Bright agency styling, project-led layout, bold service blocks.",
  },
  {
    slug: "277-fifth-nomad",
    index: "13",
    title: "277 Fifth Avenue",
    summary:
      "Luxury real-estate site for a NoMad condominium tower in New York, with residences, amenities, neighborhood, and a live availability table.",
    impact: "High-end property marketing with pricing and floor plans easy to reach.",
    year: "2024",
    role: "Team",
    url: "https://277fifthnomad.com/",
    tags: ["WordPress", "Real Estate", "Luxury"],
    overview:
      "277 Fifth Avenue is a residential tower in NoMad, designed by Rafael Viñoly with interiors by Jeffrey Beers International. The site presents the residences, finishes, amenities, and neighborhood, then lists available homes with price, exposure, and floor plans.",
    responsibilities: [
      "Present residences, kitchens, baths, and amenities with rich imagery",
      "Build the availability table with pricing and floor plan links",
      "Provide a sales contact path for buyers",
    ],
    approach: [
      "Let architecture and photography carry the story.",
      "Keep availability and pricing a single scroll away.",
      "Use restrained type so the property stays the hero.",
    ],
    structure: ["Home", "Residences", "Amenities", "NoMad", "Availability", "Contact"],
    style:
      "Luxury editorial layout, large imagery, restrained typography.",
  },
  {
    slug: "uniresa",
    index: "14",
    title: "Uniresa",
    summary:
      "Hotel and furnished-apartment booking platform for Cameroon, with verified listings, transparent prices, and last-minute weekend offers.",
    impact: "Travellers go from search to booking in about two minutes.",
    year: "2026",
    role: "Team",
    url: "https://www.uniresa.com/en",
    tags: ["Next.js", "Booking", "Travel"],
    overview:
      "Uniresa lets travellers find hotels and furnished apartments across Cameroon, from Kribi’s beaches to Douala and Yaoundé. The site features verified listings, transparent prices, destination guides, last-minute offers, and an English and French experience.",
    responsibilities: [
      "Build the search and listing browsing experience",
      "Present last-minute offers and destination guides",
      "Support a bilingual interface",
    ],
    approach: [
      "Put search and trust signals above the fold.",
      "Show clear prices so visitors can decide quickly.",
      "Keep booking short enough to finish on mobile.",
    ],
    structure: ["Home", "Search", "Listings", "Last-minute offers", "Destinations", "Contact"],
    style:
      "Clean travel marketplace, image-led listings, clear price presentation.",
  },
  {
    slug: "hodi-stay",
    index: "15",
    title: "Hodi Stay",
    summary:
      "Conversational booking site for verified stays and local experiences across Africa, with an assistant that guides search, booking, and mobile-money payment.",
    impact: "Booking and local help in one conversation instead of a search form.",
    year: "2026",
    role: "Team",
    url: "https://hodistay.com/",
    tags: ["Next.js", "AI Assistant", "Travel"],
    overview:
      "Hodi Stay helps travellers find places checked by a person, from a night in Kigali to a month-long stay. A chat assistant takes the request in writing or voice, suggests verified places, confirms dates with the host, and guides payment by mobile money or bank transfer, then helps with guides, drivers, and tours.",
    responsibilities: [
      "Build the conversational search and suggestion experience",
      "Present the payment flow and cancellation conditions clearly",
      "Create the host onboarding path for listing a place",
    ],
    approach: [
      "Replace a long search form with one conversation.",
      "Explain how payment and confirmation work before the user commits.",
      "Make hosts feel supported by a real team.",
    ],
    structure: ["Home", "Places", "How it works", "Payments", "Host a place"],
    style:
      "Friendly conversational interface, warm travel imagery, simple step-by-step flow.",
  },
];

export const highlights = [
  {
    title: "6+ years, full time",
    description:
      "More than six years of high-intensity, full-time work delivering end-to-end web applications and digital products.",
  },
  {
    title: "ServiceNow & HubSpot",
    description:
      "Full-Stack Software Engineer at ServiceNow and Product Engineer at HubSpot, from core features to product strategy.",
  },
  {
    title: "Reliable and fast",
    description:
      "99.9% uptime on high-concurrency features, and API response times cut by more than 35% with Prisma and Redis caching.",
  },
  {
    title: "AI-assisted workflows",
    description:
      "Automation and LLM-based tooling that speed up debugging, refactoring, code review, and documentation.",
  },
] as const;

export const stats = [
  { value: "6+", label: "Years building software" },
  { value: "99.9%", label: "Uptime on core features" },
  { value: "35%+", label: "Faster response times" },
  { value: String(projects.length), label: "Live client sites" },
] as const;

export const skillGroups = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "Python", "Go", "SQL", "HTML5 / CSS3"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Redux Toolkit", "Zustand", "HTML5 / SASS"],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Python (FastAPI / Django)",
      "RESTful APIs",
      "GraphQL",
      "WebSockets",
    ],
  },
  {
    title: "Databases & Caching",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM", "Supabase"],
  },
  {
    title: "Testing & Quality",
    items: ["Jest", "Cypress", "Playwright", "Postman"],
  },
  {
    title: "Architecture & Methodologies",
    items: [
      "Microservices",
      "Event-Driven Architecture",
      "Serverless",
      "Agile / Scrum",
      "Product Analytics",
      "AI-Assisted Workflows",
    ],
  },
] as const;

export const services = [
  {
    title: "Full-stack engineering",
    description:
      "Scalable applications, APIs, and data layers built end to end with TypeScript, Next.js, Node.js, and PostgreSQL.",
  },
  {
    title: "Product engineering",
    description:
      "Turning user needs and product requirements into shipped solutions, with UX and architecture decisions tied to outcomes.",
  },
  {
    title: "Delivery & reliability",
    description:
      "Automated tests, CI/CD pipelines, and performance work so releases ship daily and systems stay healthy.",
  },
] as const;

export const experience = [
  {
    period: "August 2023 — September 2026",
    title: "Full-Stack Software Engineer",
    place: "ServiceNow",
    summary:
      "Engineered and maintained core full-stack features with TypeScript, Next.js, Node.js, and PostgreSQL for high-concurrency user bases.",
    points: [
      "Supported high-concurrency user bases with 99.9% uptime",
      "Architected scalable RESTful and GraphQL APIs and optimized database queries with Prisma and Redis caching, reducing response times by over 35%",
      "Took ownership of incident resolution, hotfixes, and continuous deployments for high-volume workloads and critical system operations",
      "Implemented end-to-end test suites with Jest and Playwright, plus GitHub Actions CI/CD pipelines, moving release cycles from weeks to daily continuous delivery",
      "Integrated AI workflows and automation scripts to accelerate debugging, code refactoring, and code review across the engineering team",
    ],
  },
  {
    period: "July 2023 — August 2026",
    title: "Product Engineer",
    place: "HubSpot",
    summary:
      "Bridged technical execution and business strategy by translating user needs and product requirements into solutions with React, Tailwind CSS, FastAPI, and AWS.",
    points: [
      "Contributed to product discovery, feature scoping, and system design, advocating UX/UI and architecture choices that improved conversion metrics and user engagement",
      "Designed modular, microservices-based backends and AWS Lambda serverless functions, lowering infrastructure costs while increasing throughput",
      "Partnered with product managers and stakeholders to find bottlenecks and propose optimizations that improved development velocity and feature impact",
      "Led technical refactoring that reduced technical debt by 30% and improved Web Vitals and frontend rendering performance",
    ],
  },
] as const;

export const engineeringProjects = [
  {
    title: "High-Throughput SaaS Analytics Platform",
    role: "Lead Engineer",
    stack: ["Next.js", "Tailwind CSS", "NestJS", "Redis", "PostgreSQL", "WebSockets"],
    points: [
      "Built an end-to-end analytical dashboard using Next.js, Tailwind CSS, Node.js (NestJS), Redis, and PostgreSQL",
      "Implemented real-time data streaming with WebSockets and optimized aggregation queries to process more than 1M daily data points efficiently",
    ],
  },
  {
    title: "AI-Enhanced Workflow & Automation Suite",
    role: "Developer & Architect",
    stack: ["LLM APIs", "FastAPI", "TypeScript", "Docker"],
    points: [
      "Developed a developer productivity tool integrating LLM APIs, FastAPI, TypeScript, and Docker",
      "Streamlined automated code quality assessments and documentation generation",
    ],
  },
] as const;

export const education = [
  {
    period: "Bachelor of Science",
    title: "B.S. in Computer Science / Systems Engineering",
    place: "University",
    summary:
      "A university degree in computer science and systems engineering: the foundations of software, systems, and data behind the professional work that followed.",
    points: [
      "Core training across software engineering, systems, and data",
      "Academic grounding for full-stack and product engineering work",
      "A multi-year path that led directly into shipping production software",
    ],
  },
] as const;

export const journey = [
  {
    year: "Study",
    title: "Computer Science / Systems Engineering",
    description:
      "A B.S. degree, the academic base behind the engineering work that came next.",
  },
  {
    year: "2023",
    title: "ServiceNow and HubSpot",
    description:
      "Started as a Product Engineer at HubSpot in July and as a Full-Stack Software Engineer at ServiceNow in August.",
  },
  {
    year: "2023 — 2026",
    title: "Reliability, speed, and delivery",
    description:
      "99.9% uptime, API response times cut by over 35%, technical debt reduced by 30%, and release cycles moved from weeks to daily.",
  },
  {
    year: "2026",
    title: "A public home",
    description:
      "This portfolio gathers the work in one place: the experience, the projects, and a direct way to get in touch.",
  },
] as const;

export const achievements = [
  {
    value: "6+",
    label: "Years of professional software work",
    detail:
      "Full-time delivery of end-to-end web applications and digital products.",
  },
  {
    value: "99.9%",
    label: "Uptime on high-concurrency features",
    detail:
      "Core full-stack features at ServiceNow serving high-concurrency user bases.",
  },
  {
    value: "35%+",
    label: "Faster API response times",
    detail:
      "Achieved by optimizing database queries with Prisma and adding Redis caching.",
  },
  {
    value: "30%",
    label: "Technical debt reduced",
    detail:
      "Led refactoring initiatives at HubSpot that also improved Web Vitals and frontend rendering performance.",
  },
  {
    value: "1M+",
    label: "Daily data points processed",
    detail:
      "Real-time analytics platform using WebSockets and optimized aggregation queries.",
  },
  {
    value: "Daily",
    label: "Continuous delivery",
    detail:
      "Jest and Playwright test suites plus GitHub Actions CI/CD moved release cycles from weeks to daily.",
  },
] as const;

export const certifications = [
  {
    title: "Full-stack web engineering",
    detail:
      "TypeScript, Next.js, React, Node.js, NestJS, and PostgreSQL used to build and maintain production features.",
  },
  {
    title: "API and data design",
    detail:
      "RESTful and GraphQL APIs, Prisma ORM, Redis caching, and query optimization so products can grow without a rewrite.",
  },
  {
    title: "Testing and CI/CD",
    detail:
      "End-to-end suites with Jest, Cypress, and Playwright, and GitHub Actions pipelines for continuous delivery.",
  },
  {
    title: "Cloud and architecture",
    detail:
      "Microservices, event-driven design, and AWS Lambda serverless functions that lower costs and raise throughput.",
  },
  {
    title: "Product engineering",
    detail:
      "Product discovery, feature scoping, and system design aligned with user needs and business outcomes.",
  },
  {
    title: "AI-assisted development",
    detail:
      "LLM APIs, automation scripts, and AI workflows for debugging, refactoring, code review, and documentation.",
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
