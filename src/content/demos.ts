export type DemoSite = {
  slug: string;
  name: string;
  tagline: string;
  location: string;
  theme: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentText: string;
    border: string;
    hero: string;
    radius: string;
    fontDisplay: string;
  };
  nav: string[];
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    primary: string;
    secondary: string;
  };
  features: { title: string; text: string }[];
  sections: {
    id: string;
    title: string;
    text: string;
    items?: { title: string; text: string }[];
  }[];
  cta: { title: string; text: string; button: string };
  footer: string;
};

export const demos: DemoSite[] = [
  {
    slug: "norte-clinica",
    name: "Norte Clínica",
    tagline: "Outpatient care, clearly guided",
    location: "Bogotá, Colombia",
    theme: {
      bg: "#f4f8f8",
      surface: "#ffffff",
      text: "#16323a",
      muted: "#5d747a",
      accent: "#1f7a7a",
      accentText: "#ffffff",
      border: "#d5e3e4",
      hero: "linear-gradient(135deg, #e8f4f4 0%, #f7fbfb 55%, #dfeeee 100%)",
      radius: "18px",
      fontDisplay: "Georgia, 'Times New Roman', serif",
    },
    nav: ["Home", "Specialties", "Doctors", "Appointments", "Insurance", "Contact"],
    hero: {
      eyebrow: "Family & specialty care",
      title: "Care that starts with clarity.",
      text: "Find the right specialty, meet your doctor, and book an appointment without the phone maze.",
      primary: "Book appointment",
      secondary: "View specialties",
    },
    features: [
      { title: "Same-week slots", text: "Open appointments across core specialties." },
      { title: "Clear insurance notes", text: "Coverage basics before you arrive." },
      { title: "Patient-first copy", text: "Language that explains the next step." },
    ],
    sections: [
      {
        id: "specialties",
        title: "Specialties",
        text: "Focused outpatient care with dedicated pages for each practice area.",
        items: [
          { title: "General medicine", text: "Checkups, referrals, and ongoing care." },
          { title: "Cardiology", text: "Heart health consults and follow-up plans." },
          { title: "Dermatology", text: "Skin concerns with calm, private scheduling." },
        ],
      },
      {
        id: "doctors",
        title: "Doctors",
        text: "Short profiles that help patients choose with confidence.",
        items: [
          { title: "Dra. Elena Ruiz", text: "Internal medicine · Mon–Thu" },
          { title: "Dr. Mateo Cruz", text: "Cardiology · Tue–Fri" },
          { title: "Dra. Sofía Beltrán", text: "Dermatology · Wed–Sat" },
        ],
      },
      {
        id: "appointments",
        title: "Appointments",
        text: "A short booking path: specialty, preferred day, and contact details.",
      },
      {
        id: "insurance",
        title: "Insurance",
        text: "We list accepted plans and what to bring. Emergency guidance stays visible but separate from booking.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "Calle 95 #12-40 · Mon–Sat 7:00–19:00 · +57 601 555 0140",
      },
    ],
    cta: {
      title: "Ready for a visit?",
      text: "Share a preferred day and specialty. We confirm within one business day.",
      button: "Request appointment",
    },
    footer: "Norte Clínica · Demo clinic website · Fictional practice",
  },
  {
    slug: "cafe-ladera",
    name: "Café Ladera",
    tagline: "Coffee on the hillside",
    location: "Chapinero, Bogotá",
    theme: {
      bg: "#f6efe6",
      surface: "#fffaf4",
      text: "#2c1c12",
      muted: "#7a5c47",
      accent: "#8b4518",
      accentText: "#fff7ee",
      border: "#e5d5c4",
      hero: "linear-gradient(160deg, #3b2418 0%, #6b3e24 48%, #c49a6c 100%)",
      radius: "22px",
      fontDisplay: "Georgia, serif",
    },
    nav: ["Home", "Menu", "Seasonal", "Location", "Catering", "Contact"],
    hero: {
      eyebrow: "Open daily · 7:00–20:00",
      title: "Slow cups. Fast mornings.",
      text: "A neighborhood café for people who want the menu, the hours, and the walk from the bus stop — without the fluff.",
      primary: "Today’s menu",
      secondary: "Get directions",
    },
    features: [
      { title: "Daypart menus", text: "Breakfast, lunch, and late coffee." },
      { title: "Local roasting notes", text: "Origin stories kept short." },
      { title: "Catering trays", text: "Office orders with a simple form." },
    ],
    sections: [
      {
        id: "menu",
        title: "Menu",
        text: "Espresso, filter, and kitchen plates that fit a lunch break.",
        items: [
          { title: "Ladera latte", text: "House blend · oat or dairy" },
          { title: "Arepa board", text: "Cheese, avocado, salsa" },
          { title: "Filter hour", text: "Single origin · noon pours" },
        ],
      },
      {
        id: "seasonal",
        title: "Seasonal",
        text: "Limited sweets and cold brew that rotate with the weather.",
      },
      {
        id: "location",
        title: "Location",
        text: "Carrera 5 #61-20 · Two minutes from the TransMilenio exit.",
      },
      {
        id: "catering",
        title: "Catering",
        text: "Boxes for teams of 8–40. Order two days ahead.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "hola@cafeladera.demo · +57 300 555 2211",
      },
    ],
    cta: {
      title: "Reserve a corner table",
      text: "Weekday mornings fill up. Send a note for groups larger than six.",
      button: "Send a note",
    },
    footer: "Café Ladera · Demo café website · Fictional shop",
  },
  {
    slug: "estudio-viento",
    name: "Estudio Viento",
    tagline: "Architecture & interiors",
    location: "Medellín",
    theme: {
      bg: "#111111",
      surface: "#1a1a1a",
      text: "#f2f2f0",
      muted: "#9a9a94",
      accent: "#d8d2c4",
      accentText: "#111111",
      border: "#2c2c2c",
      hero: "linear-gradient(180deg, #0c0c0c 0%, #1d1d1d 100%)",
      radius: "4px",
      fontDisplay: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    },
    nav: ["Home", "Projects", "Approach", "Studio", "Contact"],
    hero: {
      eyebrow: "Selected work 2019–2026",
      title: "Spaces with a clear brief.",
      text: "Residential and cultural projects documented as case studies — brief, constraints, drawings, finish.",
      primary: "View projects",
      secondary: "Our approach",
    },
    features: [
      { title: "Case studies", text: "Every project has the same readable spine." },
      { title: "Measured photography", text: "Plans and rooms in conversation." },
      { title: "Quiet navigation", text: "The work stays louder than the chrome." },
    ],
    sections: [
      {
        id: "projects",
        title: "Projects",
        text: "Houses, ateliers, and public interiors across the Andes corridor.",
        items: [
          { title: "Casa Nube", text: "Hillside residence · 2024" },
          { title: "Atelier Sur", text: "Artist workspace · 2023" },
          { title: "Sala Río", text: "Cultural lobby · 2022" },
        ],
      },
      {
        id: "approach",
        title: "Approach",
        text: "Start with constraints. Draw less, revise more. Leave the building teachable.",
      },
      {
        id: "studio",
        title: "Studio",
        text: "A six-person practice in Laureles. Collaborations with local craftspeople.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "estudio@vientodemo.co · Visits by appointment",
      },
    ],
    cta: {
      title: "Start a conversation",
      text: "Share site, program, and timeline. We reply with fit and next steps.",
      button: "Write to the studio",
    },
    footer: "Estudio Viento · Demo architecture website · Fictional studio",
  },
  {
    slug: "bufete-altamira",
    name: "Bufete Altamira",
    tagline: "Boutique legal counsel",
    location: "Bogotá",
    theme: {
      bg: "#f7f4ef",
      surface: "#fffdf9",
      text: "#1b2430",
      muted: "#667084",
      accent: "#1e3a5f",
      accentText: "#f7f4ef",
      border: "#ddd4c6",
      hero: "linear-gradient(120deg, #1e3a5f 0%, #2f4f73 50%, #f7f4ef 50%)",
      radius: "12px",
      fontDisplay: "Georgia, 'Times New Roman', serif",
    },
    nav: ["Home", "Practice Areas", "Attorneys", "Insights", "Consultation", "Contact"],
    hero: {
      eyebrow: "Corporate · Family · Contracts",
      title: "Counsel with a measured voice.",
      text: "Practice areas, attorney bios, and a discreet consultation request — built for clients who want clarity before the first call.",
      primary: "Request consultation",
      secondary: "Practice areas",
    },
    features: [
      { title: "Focused practices", text: "Depth over a long menu of specialties." },
      { title: "Human bios", text: "Attorneys introduced without theater." },
      { title: "Lean intake", text: "Only the facts counsel needs to triage." },
    ],
    sections: [
      {
        id: "practice-areas",
        title: "Practice Areas",
        text: "Corporate formation, family matters, and commercial contracts.",
        items: [
          { title: "Corporate", text: "Entity setup and governance." },
          { title: "Family", text: "Sensitive matters with private scheduling." },
          { title: "Contracts", text: "Review and negotiation support." },
        ],
      },
      {
        id: "attorneys",
        title: "Attorneys",
        text: "A small team with named partners and clear availability.",
      },
      {
        id: "insights",
        title: "Insights",
        text: "Short notes for founders and families — not a content mill.",
      },
      {
        id: "consultation",
        title: "Consultation",
        text: "Tell us the matter type and urgency. We confirm a slot.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "Calle 72 · contacto@altamirademo.co",
      },
    ],
    cta: {
      title: "Arrange a consultation",
      text: "Your note stays confidential. We respond within one business day.",
      button: "Start consultation request",
    },
    footer: "Bufete Altamira · Demo law firm website · Fictional firm",
  },
  {
    slug: "costa-norte",
    name: "Costa Norte",
    tagline: "Seafood & sea air",
    location: "Santa Marta",
    theme: {
      bg: "#071b24",
      surface: "#0d2833",
      text: "#f3f7f8",
      muted: "#9bb4bd",
      accent: "#e8b86d",
      accentText: "#071b24",
      border: "#1d3d4a",
      hero: "linear-gradient(160deg, #04151c 0%, #0f3644 45%, #1c5a68 100%)",
      radius: "20px",
      fontDisplay: "Georgia, serif",
    },
    nav: ["Home", "Menu", "Reservations", "Private Dining", "Gallery", "Contact"],
    hero: {
      eyebrow: "Dinner from 18:00",
      title: "Tonight’s catch, reserved seats.",
      text: "A coastal restaurant site where atmosphere and reservations share the same first screen.",
      primary: "Reserve a table",
      secondary: "View menu",
    },
    features: [
      { title: "Evening menu", text: "Chapters for raw bar, grill, and sweets." },
      { title: "Fast booking", text: "Party size and time in three fields." },
      { title: "Private dining", text: "Rooms for eight to twenty-four." },
    ],
    sections: [
      {
        id: "menu",
        title: "Menu",
        text: "Seasonal plates with a short wine list.",
        items: [
          { title: "Ceviche Norte", text: "Lime, sweet potato, cancha" },
          { title: "Grilled snapper", text: "Herb oil · plantain" },
          { title: "Coconut flan", text: "Caramel · sea salt" },
        ],
      },
      {
        id: "reservations",
        title: "Reservations",
        text: "Book for the dining room. Walk-ins welcome at the bar.",
      },
      {
        id: "private-dining",
        title: "Private Dining",
        text: "Custom menus for celebrations and team dinners.",
      },
      {
        id: "gallery",
        title: "Gallery",
        text: "Kitchen light, terrace evenings, and plated fish.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "Malecón 120 · reservas@costanortedemo.co",
      },
    ],
    cta: {
      title: "Hold a table",
      text: "Friday and Saturday fill early. Share your preferred hour.",
      button: "Request reservation",
    },
    footer: "Costa Norte · Demo restaurant website · Fictional venue",
  },
  {
    slug: "escuela-atelier",
    name: "Escuela Atelier",
    tagline: "Languages with a clear path",
    location: "Cali",
    theme: {
      bg: "#f3f5fb",
      surface: "#ffffff",
      text: "#1c2438",
      muted: "#667190",
      accent: "#3f5bdb",
      accentText: "#ffffff",
      border: "#d9dff0",
      hero: "linear-gradient(135deg, #e8ecfb 0%, #f7f8fd 60%)",
      radius: "16px",
      fontDisplay: "system-ui, sans-serif",
    },
    nav: ["Home", "Courses", "Levels", "Teachers", "Enroll", "FAQ"],
    hero: {
      eyebrow: "Spanish · English · French",
      title: "Know your level. Pick a schedule. Enroll.",
      text: "A language school site that guides placement before payment — so students start in the right room.",
      primary: "Browse courses",
      secondary: "Level guide",
    },
    features: [
      { title: "Level guide", text: "A short path from self-check to recommendation." },
      { title: "Filterable catalog", text: "Evenings, intensives, and private lessons." },
      { title: "Teacher pages", text: "Faces and languages in one grid." },
    ],
    sections: [
      {
        id: "courses",
        title: "Courses",
        text: "Group classes and private tracks with published start dates.",
        items: [
          { title: "Evening English", text: "A2–B1 · Mon & Wed" },
          { title: "Intensive Spanish", text: "B1 · Four weeks" },
          { title: "French atelier", text: "Conversation · Saturdays" },
        ],
      },
      {
        id: "levels",
        title: "Levels",
        text: "CEFR-aligned descriptions without academic fog.",
      },
      {
        id: "teachers",
        title: "Teachers",
        text: "Practicing instructors with office-hour notes.",
      },
      {
        id: "enroll",
        title: "Enroll",
        text: "Choose course, confirm schedule, submit payment intent.",
      },
      {
        id: "faq",
        title: "FAQ",
        text: "Refunds, placement tests, and materials.",
      },
    ],
    cta: {
      title: "Start enrollment",
      text: "Share your current level guess. We confirm a class that fits.",
      button: "Enroll now",
    },
    footer: "Escuela Atelier · Demo school website · Fictional academy",
  },
  {
    slug: "habitat-inmobiliaria",
    name: "Hábitat Inmobiliaria",
    tagline: "Homes worth comparing",
    location: "Colombia",
    theme: {
      bg: "#f5f6f4",
      surface: "#ffffff",
      text: "#1a211c",
      muted: "#66726a",
      accent: "#2f6b4f",
      accentText: "#f5f6f4",
      border: "#d7ddd8",
      hero: "linear-gradient(180deg, #eef2ef 0%, #f8faf8 100%)",
      radius: "14px",
      fontDisplay: "system-ui, sans-serif",
    },
    nav: ["Home", "Search", "Agents", "Sell With Us", "Contact"],
    hero: {
      eyebrow: "Buy · Rent · Sell",
      title: "Search first. Romance second.",
      text: "Listings built for scanning: price, size, neighborhood, and a single contact path per home.",
      primary: "Search listings",
      secondary: "Meet agents",
    },
    features: [
      { title: "Fast filters", text: "City, budget, and bedrooms without clutter." },
      { title: "Detail pages", text: "Facts, floor plans, and photo sets." },
      { title: "Inquiry context", text: "Agents receive the listing with the message." },
    ],
    sections: [
      {
        id: "search",
        title: "Featured listings",
        text: "A sample of homes ready for a serious walk-through.",
        items: [
          { title: "Apartamento Cedritos", text: "3 bed · $420M COP" },
          { title: "Casa Envigado", text: "4 bed · garden · $890M COP" },
          { title: "Loft Centro", text: "1 bed · rent · $3.2M COP" },
        ],
      },
      {
        id: "agents",
        title: "Agents",
        text: "Local specialists with response-time expectations published.",
      },
      {
        id: "sell",
        title: "Sell With Us",
        text: "Valuation visit, listing package, and weekly reports.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "hola@habitatdemo.co · Offices in Bogotá and Medellín",
      },
    ],
    cta: {
      title: "Ask about a listing",
      text: "Include preferred visits. We coordinate with the listing agent.",
      button: "Send inquiry",
    },
    footer: "Hábitat Inmobiliaria · Demo brokerage website · Fictional agency",
  },
  {
    slug: "fitroom-studio",
    name: "Fitroom Studio",
    tagline: "Train with intent",
    location: "Barranquilla",
    theme: {
      bg: "#0e0f10",
      surface: "#17191b",
      text: "#f4f6f5",
      muted: "#9aa3a0",
      accent: "#c6ff4a",
      accentText: "#11140c",
      border: "#2a2e31",
      hero: "linear-gradient(145deg, #0e0f10 0%, #1a2218 55%, #0e0f10 100%)",
      radius: "10px",
      fontDisplay: "Impact, Haettenschweiler, sans-serif",
    },
    nav: ["Home", "Classes", "Memberships", "Coaches", "Trial", "Contact"],
    hero: {
      eyebrow: "Strength · Conditioning · Mobility",
      title: "Schedule up. Excuses down.",
      text: "Boutique gym energy with an ordered class board and a trial booking path that finishes on a phone.",
      primary: "Book a trial",
      secondary: "See classes",
    },
    features: [
      { title: "Weekly board", text: "Coaches and times in one table." },
      { title: "Membership tiers", text: "Compare without a feature wall." },
      { title: "Trial first", text: "One free session, no maze." },
    ],
    sections: [
      {
        id: "classes",
        title: "Classes",
        text: "Morning lifts, noon express, and evening conditioning.",
        items: [
          { title: "Open lift", text: "6:00 · Coach Ana" },
          { title: "HIIT 30", text: "12:15 · Coach Leo" },
          { title: "Mobility", text: "18:30 · Coach Mari" },
        ],
      },
      {
        id: "memberships",
        title: "Memberships",
        text: "Unlimited, eight-pack, and drop-in options.",
      },
      {
        id: "coaches",
        title: "Coaches",
        text: "Named trainers with specialties listed.",
      },
      {
        id: "trial",
        title: "Trial",
        text: "Pick a class. We hold a spot and send confirmation.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "Calle 84 · hola@fitroomdemo.co",
      },
    ],
    cta: {
      title: "Take the free trial",
      text: "Tell us your preferred time window. We confirm within hours.",
      button: "Claim trial",
    },
    footer: "Fitroom Studio · Demo gym website · Fictional studio",
  },
  {
    slug: "orbe-contadores",
    name: "Orbe Contadores",
    tagline: "Accounting without fog",
    location: "Bogotá",
    theme: {
      bg: "#eef2f4",
      surface: "#ffffff",
      text: "#172027",
      muted: "#5f6d76",
      accent: "#1f6f5b",
      accentText: "#ffffff",
      border: "#d0dbe0",
      hero: "linear-gradient(120deg, #dce8e4 0%, #eef2f4 50%, #ffffff 100%)",
      radius: "12px",
      fontDisplay: "system-ui, sans-serif",
    },
    nav: ["Home", "Services", "Packages", "Process", "Resources", "Contact"],
    hero: {
      eyebrow: "For founders & growing teams",
      title: "Books, taxes, and a clear monthly rhythm.",
      text: "Service packages and an intake form that collects company type before the first call.",
      primary: "View packages",
      secondary: "Start intake",
    },
    features: [
      { title: "Monthly packages", text: "Scoped work with published timelines." },
      { title: "Tax season plan", text: "Deadlines listed early." },
      { title: "Startup setup", text: "Chart of accounts in week one." },
    ],
    sections: [
      {
        id: "services",
        title: "Services",
        text: "Bookkeeping, payroll coordination, and tax advisory.",
        items: [
          { title: "Bookkeeping", text: "Monthly close · bank rules" },
          { title: "Tax", text: "Planning and filing support" },
          { title: "Advisory", text: "Cash runway conversations" },
        ],
      },
      {
        id: "packages",
        title: "Packages",
        text: "Starter, Growth, and Contado — comparable side by side.",
      },
      {
        id: "process",
        title: "Process",
        text: "Intake → kickoff → monthly close → quarterly review.",
      },
      {
        id: "resources",
        title: "Resources",
        text: "Checklists for incorporation and first hire.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "equipo@orbedemo.co · Remote-first with Bogotá hours",
      },
    ],
    cta: {
      title: "Begin client intake",
      text: "Company type, tool stack, and urgency — then we schedule.",
      button: "Open intake form",
    },
    footer: "Orbe Contadores · Demo accounting website · Fictional firm",
  },
  {
    slug: "botanica-verde",
    name: "Botánica Verde",
    tagline: "Plants with care notes",
    location: "Pereira",
    theme: {
      bg: "#f3f6ef",
      surface: "#fbfff7",
      text: "#1f3324",
      muted: "#5f7463",
      accent: "#3d7a4d",
      accentText: "#f3f6ef",
      border: "#d5e2d4",
      hero: "linear-gradient(160deg, #d9ead7 0%, #f3f6ef 55%, #e7f0df 100%)",
      radius: "24px",
      fontDisplay: "Georgia, serif",
    },
    nav: ["Home", "Shop", "Care Guides", "Visit", "Contact"],
    hero: {
      eyebrow: "Nursery & garden shop",
      title: "Bring home a plant that will live.",
      text: "Catalog by light and size, with care guides sitting next to every product — not buried in a blog.",
      primary: "Browse plants",
      secondary: "Care guides",
    },
    features: [
      { title: "Smart filters", text: "Light, pet-safe, and size." },
      { title: "Care beside SKU", text: "Water and light on the product page." },
      { title: "Local pickup", text: "Seasonal stock without fake shipping promises." },
    ],
    sections: [
      {
        id: "shop",
        title: "Shop",
        text: "A sample of plants ready for a bright apartment.",
        items: [
          { title: "Monstera", text: "Bright indirect · medium" },
          { title: "Sansevieria", text: "Low light · easy" },
          { title: "Calathea", text: "Humidity loving · medium" },
        ],
      },
      {
        id: "care",
        title: "Care Guides",
        text: "Watering, soil, and recovery tips written like a friend.",
      },
      {
        id: "visit",
        title: "Visit",
        text: "Nursery hours and parking notes for weekend shoppers.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "hola@botanicademo.co · Pickup Tue–Sun",
      },
    ],
    cta: {
      title: "Ask about availability",
      text: "Tell us the light in your room. We suggest a match.",
      button: "Ask the nursery",
    },
    footer: "Botánica Verde · Demo nursery website · Fictional shop",
  },
  {
    slug: "ruta-logistica",
    name: "Ruta Logística",
    tagline: "Freight with clear corridors",
    location: "Colombia",
    theme: {
      bg: "#12151a",
      surface: "#1b2129",
      text: "#eef2f6",
      muted: "#9aa6b2",
      accent: "#ff7a18",
      accentText: "#12151a",
      border: "#2c3540",
      hero: "linear-gradient(135deg, #12151a 0%, #243041 50%, #12151a 100%)",
      radius: "8px",
      fontDisplay: "system-ui, sans-serif",
    },
    nav: ["Home", "Services", "Coverage", "Industries", "Get a Quote", "Contact"],
    hero: {
      eyebrow: "Regional freight · Last mile",
      title: "Quote with cargo type already set.",
      text: "A logistics site that speaks in lanes, windows, and handoffs — then captures a quote without a long questionnaire.",
      primary: "Get a quote",
      secondary: "View coverage",
    },
    features: [
      { title: "Service lines", text: "FTL, LTL, and dedicated runs." },
      { title: "Coverage story", text: "Corridors explained without noise." },
      { title: "Quote workflow", text: "Weight, lane, and window first." },
    ],
    sections: [
      {
        id: "services",
        title: "Services",
        text: "From port transfer to city distribution.",
        items: [
          { title: "Full truckload", text: "Fixed windows · tracked" },
          { title: "LTL", text: "Consolidated lanes" },
          { title: "Last mile", text: "Urban delivery teams" },
        ],
      },
      {
        id: "coverage",
        title: "Coverage",
        text: "Andean corridor plus Caribbean ports.",
      },
      {
        id: "industries",
        title: "Industries",
        text: "Retail, food cold-chain, and industrial parts.",
      },
      {
        id: "quote",
        title: "Get a Quote",
        text: "Origin, destination, cargo class, and preferred window.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "ops@rutademo.co · Dispatch desk 5:00–22:00",
      },
    ],
    cta: {
      title: "Request a lane quote",
      text: "We return options with windows and constraints attached.",
      button: "Start quote",
    },
    footer: "Ruta Logística · Demo logistics website · Fictional carrier",
  },
  {
    slug: "posada-mirador",
    name: "Posada Mirador",
    tagline: "A hillside inn",
    location: "Villa de Leyva",
    theme: {
      bg: "#f3ebe2",
      surface: "#fff9f2",
      text: "#2a2118",
      muted: "#7a6a58",
      accent: "#8a5a3b",
      accentText: "#fff9f2",
      border: "#e2d4c4",
      hero: "linear-gradient(180deg, #d9c3a8 0%, #f3ebe2 55%, #fff9f2 100%)",
      radius: "18px",
      fontDisplay: "Georgia, serif",
    },
    nav: ["Home", "Rooms", "Packages", "Location", "Inquire", "Contact"],
    hero: {
      eyebrow: "Eight rooms · Breakfast included",
      title: "Wake to the valley.",
      text: "A boutique inn site that sells place before price, then asks for dates without trapping guests in a dead booking engine.",
      primary: "View rooms",
      secondary: "Inquire about dates",
    },
    features: [
      { title: "Room stories", text: "Amenities and photos in a shared template." },
      { title: "Weekend packages", text: "Dinner + stay bundles." },
      { title: "Soft inquiry", text: "Dates first, payment later." },
    ],
    sections: [
      {
        id: "rooms",
        title: "Rooms",
        text: "Courtyard, terrace, and mirador suites.",
        items: [
          { title: "Courtyard", text: "Queen · garden view" },
          { title: "Terrace", text: "King · outdoor shower" },
          { title: "Mirador", text: "Suite · valley light" },
        ],
      },
      {
        id: "packages",
        title: "Packages",
        text: "Two-night escapes with tasting menus.",
      },
      {
        id: "location",
        title: "Location",
        text: "Fifteen minutes above the plaza. Parking on site.",
      },
      {
        id: "inquire",
        title: "Inquire",
        text: "Share dates and room preference. We confirm availability.",
      },
      {
        id: "contact",
        title: "Contact",
        text: "stay@miradordemo.co · +57 8 555 0199",
      },
    ],
    cta: {
      title: "Plan your stay",
      text: "Tell us when you hope to arrive. We reply with open rooms.",
      button: "Send inquiry",
    },
    footer: "Posada Mirador · Demo inn website · Fictional lodging",
  },
];

export function getDemo(slug: string) {
  return demos.find((demo) => demo.slug === slug);
}

export function liveSitePath(slug: string) {
  return `/sites/${slug}`;
}
