export const PROFILE = {
  brand: "KRUSHI.",
  fullName: "Krushi Amrutiya",
  role: "Aspiring Full-Stack Developer",
  tagline: "LEARN. BUILD. INNOVATE. REPEAT.",
  college: "CHARUSAT",
  universityFull: "Charotar University of Science and Technology",
  degree: "B.Tech — Computer Science & Engineering",
  year: "First Year — Semester 2",
  location: "Gujarat, India",
  email: "amrutiyakrushi@gmail.com",
  github: "https://github.com/amrutiyakrushi-code",
  liveUrl: "https://krushi-trader-7o6y.vercel.app/",
  bio: "I'm Krushi Amrutiya, a Computer Science and Engineering student at CHARUSAT exploring programming, web craft, and databases—building practical digital experiences one project at a time.",
};

export const CHAPTERS = [
  { id: "intro", label: "Intro", progress: 0.0 },
  { id: "why", label: "Why Me", progress: 0.14 },
  { id: "systems", label: "Systems", progress: 0.25 },
  { id: "city", label: "City", progress: 0.37 },
  { id: "dawn", label: "Dawn", progress: 0.46 },
  { id: "studio", label: "Studio", progress: 0.56 },
  { id: "loot", label: "Projects", progress: 0.67 },
  { id: "book", label: "Journey", progress: 0.78 },
  { id: "contact", label: "Contact", progress: 0.89 },
  { id: "meet", label: "Meet", progress: 0.99 },
];

export const PROJECTS = [
  {
    id: "trader",
    index: "01",
    shelfSlot: 0,
    title: "Krushi Trader",
    shortLabel: "TRADER",
    status: "Published Live on Vercel",
    accent: "#2DD4A3",
    cardBg: "#12211D",
    summary:
      "My first publicly deployed web application—taking code from local development straight to a live Vercel URL.",
    details:
      "Krushi Trader marks my first verified live web deployment milestone. Explore the live app on Vercel or inspect my repositories on GitHub.",
    highlights: [
      "Publicly live and deployed on Vercel",
      "First end-to-end deployment milestone",
      "Available via GitHub profile",
    ],
    tags: ["Web Development", "Vercel", "GitHub"],
    liveUrl: "https://krushi-trader-7o6y.vercel.app/",
    githubUrl: "https://github.com/amrutiyakrushi-code",
  },
  {
    id: "pennywise",
    index: "02",
    shelfSlot: 1,
    title: "PennyWise",
    shortLabel: "PENNYWISE",
    status: "Student Money Manager Concept",
    accent: "#5AA0FF",
    cardBg: "#121C2E",
    summary:
      "A student money management concept exploring Vite, Supabase, and SQL—tracking pocket money, budgets, reminders, and reports.",
    details:
      "Built as a learning exploration around real student personal finance flows using modern frontend tooling and relational SQL concepts.",
    highlights: [
      "Pocket money & daily expense tracking",
      "Monthly budgets & clean categories",
      "Excel / PDF export & reminders scope",
      "Lent money & balance overview",
    ],
    tags: ["Vite", "Supabase", "SQL"],
    liveUrl: null,
    githubUrl: "https://github.com/amrutiyakrushi-code",
  },
  {
    id: "echo",
    index: "03",
    shelfSlot: 2,
    title: "ECHO",
    shortLabel: "ECHO",
    status: "Black & Gold Editorial Concept",
    accent: "#D4AF6A",
    cardBg: "#16130E",
    summary:
      "A luxury obsidian-and-gold editorial website concept crafted with HTML, CSS, and JavaScript to practise high-contrast typography.",
    details:
      "A visual study pairing matte dark surfaces with restrained metallic gold accents using pure core web fundamentals.",
    highlights: [
      "Matte black-and-gold visual direction",
      "Editorial serif & mono typography",
      "Vanilla HTML, CSS, and JavaScript",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/amrutiyakrushi-code",
  },
  {
    id: "shopping",
    index: "04",
    shelfSlot: 3,
    title: "Shopping Website",
    shortLabel: "SHOP",
    status: "E-Commerce Learning Project",
    accent: "#E07A5F",
    cardBg: "#241512",
    summary:
      "An interactive e-commerce learning build with responsive product cards and live add-to-cart state transitions.",
    details:
      "Practising state updates, responsive grids, and shopping bag totals in core web technologies. Try the live mini-bag demo right inside this drawer!",
    highlights: [
      "Responsive product showcase layout",
      "Live interactive add-to-cart & reset state",
      "Built with HTML, CSS, and JavaScript",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/amrutiyakrushi-code",
  },
];

export const DEMO_SHOP_ITEMS = [
  { id: "lamp", name: "Studio Brass Lamp", price: 2400 },
  { id: "notebook", name: "Field Grid Notebook", price: 850 },
  { id: "vessel", name: "Terracotta Desk Vessel", price: 1250 },
];

export const SKILL_GROUPS = [
  {
    title: "Programming",
    badge: "Core Learning",
    color: "#3B82F6",
    items: ["C", "Java", "JavaScript"],
    note: "Building problem-solving logic, control flow, and interactive code.",
  },
  {
    title: "Frontend",
    badge: "Practical Building",
    color: "#E07A5F",
    items: ["HTML", "CSS"],
    note: "Crafting semantic layouts, responsive grids, and visual rhythm.",
  },
  {
    title: "Backend & Data",
    badge: "Exploring",
    color: "#2DD4A3",
    items: ["SQL", "Supabase"],
    note: "Exploring relational schemas, structured queries, and backend services.",
  },
  {
    title: "Tools & Exposure",
    badge: "Daily Toolkit",
    color: "#D4AF6A",
    items: ["Vite", "Next.js (Exposure)", "VS Code", "GCC / MinGW", "GitHub"],
    note: "Everyday compilation, build tooling, and version control.",
  },
];

export const BOOK_PAGES = [
  {
    pageNum: "01",
    chapter: "FOUNDATIONS",
    title: "How It Started",
    bullets: [
      "01 — Programming logic & structured thinking",
      "02 — Exploring C (GCC/MinGW) & Java OOP",
      "03 — Crafting clean HTML & CSS layouts",
      "04 — Adding interactivity with JavaScript",
    ],
    note: "First Year B.Tech CSE • CHARUSAT",
  },
  {
    pageNum: "02",
    chapter: "BUILDING REAL THINGS",
    title: "From Code to Live Web",
    bullets: [
      "05 — Designing cohesive responsive websites",
      "06 — Learning SQL & exploring Supabase",
      "07 — Prototyping PennyWise, ECHO & Shop",
      "08 — Deploying Krushi Trader on Vercel ✓",
    ],
    note: "Verified Live Milestone • 2026",
  },
  {
    pageNum: "03",
    chapter: "TOOLKIT",
    title: "Honest Skills Stack",
    bullets: [
      "Languages: C, Java, JavaScript",
      "Frontend: HTML, CSS, Vite, Next.js (exp.)",
      "Database: SQL, Supabase (exploring)",
      "Tools: VS Code, GCC / MinGW, GitHub",
    ],
    note: "Zero inflated % bars — growing daily.",
  },
];
