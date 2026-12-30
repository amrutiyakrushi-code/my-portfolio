/**
 * CENTRAL PORTFOLIO CONFIGURATION
 * -----------------------------------------------------------------
 * Everything on the website reads from this single file.
 *
 * Where to add your missing details:
 * 1. LinkedIn / Instagram URLs  → update `SOCIAL_LINKS` below
 * 2. Resume PDF                 → drop your PDF at `public/resume.pdf`
 * 3. Real project screenshots   → drop PNG/WebP files in `public/projects/`
 *                                 and update `image` on each project
 * 4. Individual GitHub repo URLs → replace `githubUrl` per project
 * 5. Certifications / Awards    → add items to `ACHIEVEMENTS` categories
 *                                 (empty categories auto-hide)
 */

export const PROFILE = {
  brand: "KRUSHI.",
  monogram: "K",
  fullName: "Krushi Amrutiya",
  role: "Computer Science Student & Aspiring Developer",
  tagline: "LEARN. BUILD. INNOVATE. REPEAT.",
  availability: "Open to learning & collaboration",
  college: "CHARUSAT",
  universityFull: "Charotar University of Science and Technology",
  degree: "B.Tech — Computer Science & Engineering",
  standing: "First Year · Semester 2",
  location: "Gujarat, India",
  email: "amrutiyakrushi@gmail.com",
  github: "https://github.com/amrutiyakrushi-code",
  resumeUrl: "/resume.pdf",
  heroIntro:
    "Hi, I'm Krushi — a Computer Science student, aspiring developer, and creative problem solver passionate about building modern digital experiences.",
  aboutLead:
    "I'm a first-year Computer Science and Engineering student at CHARUSAT, Gujarat, focused on turning curiosity and core fundamentals into clean, reliable software.",
  aboutParagraphs: [
    "My interest in programming began with understanding how structured logic can solve practical everyday problems. Starting with C and Java helped me build a disciplined foundation in how code executes, while HTML, CSS, and JavaScript opened up the visual craft of the web.",
    "My web development journey moves steadily from fundamentals to real deployments — building personal layouts, exploring interactive state management, and shipping my first live web application on Vercel.",
    "I believe in honest progress over inflated claims: learn deeply, build real projects, review what breaks, and improve one iteration at a time. Looking ahead, I aim to grow into a capable full-stack engineer building thoughtful, performant products from database to interface.",
  ],
  quickFacts: [
    { label: "University", value: "CHARUSAT" },
    { label: "Program", value: "B.Tech CSE · Year 1" },
    { label: "Semester", value: "Semester 2" },
    { label: "Location", value: "Gujarat, India" },
    { label: "Focus", value: "Full-Stack Web Dev" },
    { label: "Mindset", value: "Learn · Build · Ship" },
  ],
};

/**
 * Social links:
 * - Set `url` to a valid https:// or mailto: link to activate it.
 * - Leaving `url: null` keeps the link honestly marked as "Add URL"
 *   instead of creating a broken placeholder button.
 */
export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@amrutiyakrushi-code",
    url: "https://github.com/amrutiyakrushi-code",
    external: true,
    note: null,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Add profile URL",
    url: null, // TODO: Replace with "https://www.linkedin.com/in/your-username"
    external: true,
    note: "Update in src/data/portfolio.js",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "Add profile URL",
    url: null, // TODO: Replace with "https://www.instagram.com/your-username"
    external: true,
    note: "Update in src/data/portfolio.js",
  },
  {
    id: "email",
    label: "Email",
    handle: "amrutiyakrushi@gmail.com",
    url: "mailto:amrutiyakrushi@gmail.com",
    external: false,
    note: null,
  },
];

export const NAV_ITEMS = [
  { id: "intro", label: "Intro" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

/**
 * SKILLS
 * Honest categorization:
 * - level: "working"  → Practical familiarity / actively built with
 * - level: "learning" → Currently learning / exploring through projects
 * Zero fabricated percentages or unverified "expert" claims.
 */
export const SKILLS = [
  // Working Knowledge
  {
    name: "HTML",
    category: "Frontend",
    level: "working",
    statusLabel: "Working With",
    summary: "Semantic document structure, accessible forms, and clean page hierarchy.",
    code: "01",
  },
  {
    name: "CSS",
    category: "Frontend",
    level: "working",
    statusLabel: "Working With",
    summary: "Responsive layouts with Flexbox & Grid, design tokens, and micro-interactions.",
    code: "02",
  },
  {
    name: "JavaScript",
    category: "Language",
    level: "working",
    statusLabel: "Working With",
    summary: "DOM manipulation, state updates, async requests, and modern ES syntax.",
    code: "03",
  },
  {
    name: "C",
    category: "Language",
    level: "working",
    statusLabel: "Working With",
    summary: "Core programming logic, control flow, arrays, pointers, and GCC/MinGW builds.",
    code: "04",
  },
  {
    name: "Java",
    category: "Language",
    level: "working",
    statusLabel: "Working With",
    summary: "Object-oriented programming concepts, classes, and structured problem solving.",
    code: "05",
  },
  {
    name: "Git",
    category: "Tooling",
    level: "working",
    statusLabel: "Working With",
    summary: "Version control workflows, clean commits, and managing project iterations.",
    code: "06",
  },
  {
    name: "GitHub",
    category: "Tooling",
    level: "working",
    statusLabel: "Working With",
    summary: "Hosting source repositories, tracking changes, and linking Vercel deploys.",
    code: "07",
  },
  // Currently Learning / Exploring
  {
    name: "React",
    category: "Frontend",
    level: "learning",
    statusLabel: "Currently Learning",
    summary: "Component architecture, hooks, state management, and motion-driven interfaces.",
    code: "08",
  },
  {
    name: "Next.js",
    category: "Full-Stack",
    level: "learning",
    statusLabel: "Currently Learning",
    summary: "Exploring App Router patterns, routing, metadata, and serverless API endpoints.",
    code: "09",
  },
  {
    name: "Supabase",
    category: "Backend & Data",
    level: "learning",
    statusLabel: "Currently Learning",
    summary: "Exploring Postgres-backed tables, auth basics, and student app data flows.",
    code: "10",
  },
  {
    name: "SQL",
    category: "Backend & Data",
    level: "learning",
    statusLabel: "Currently Learning",
    summary: "Learning relational schema design, keys, joins, and structured queries.",
    code: "11",
  },
];

/**
 * PROJECTS
 * To add a new project, append a new object below and place its
 * screenshot inside `public/projects/`.
 */
export const PROJECTS = [
  {
    id: "krushi-trader",
    index: "01",
    title: "Krushi Trader",
    subtitle: "Published Web Application",
    category: "Live",
    status: "Live on Vercel",
    featured: true,
    image: "/projects/krushi-trader.svg",
    imageAlt: "Preview frame of Krushi Trader deployed on Vercel",
    description:
      "My first publicly deployed web application — taking a project from local development straight to a live Vercel production URL.",
    longDescription:
      "Krushi Trader represents my first verified end-to-end deployment milestone. It taught me how version control, repository structure, and cloud hosting come together to make code accessible on the public web.",
    highlights: [
      "Publicly live and accessible via Vercel",
      "First end-to-end local-to-production deployment milestone",
      "Source profile linked via GitHub",
    ],
    technologies: ["Web Development", "Git", "GitHub", "Vercel"],
    liveUrl: "https://krushi-trader-7o6y.vercel.app/",
    githubUrl: "https://github.com/amrutiyakrushi-code", // TODO: replace with exact repo URL if public
  },
  {
    id: "pennywise",
    index: "02",
    title: "PennyWise",
    subtitle: "Student Money Manager Concept",
    category: "Web Apps",
    status: "Concept / In Progress",
    featured: true,
    image: "/projects/pennywise.svg",
    imageAlt: "Architectural preview of PennyWise student money manager concept",
    description:
      "A student money management concept exploring Vite, Supabase, and SQL to track pocket money, monthly budgets, reminders, and reports.",
    longDescription:
      "Designed around practical student finance workflows — organizing pocket money, daily expenses, monthly category budgets, lent-money balances, reminders, and report export scope using modern frontend tooling and relational SQL concepts.",
    highlights: [
      "Pocket money and daily expense tracking flow",
      "Monthly budgets and clean expense categories",
      "Lent-money balance overview and reminder scope",
      "Exploring relational modeling with Supabase and SQL",
    ],
    technologies: ["Vite", "JavaScript", "Supabase", "SQL"],
    liveUrl: null, // Not deployed yet — displays honest status instead of a dead link
    githubUrl: "https://github.com/amrutiyakrushi-code", // TODO: replace with exact repo URL when published
  },
  {
    id: "personal-portfolio",
    index: "03",
    title: "Personal Portfolio",
    subtitle: "Luxury Dark Editorial Showcase",
    category: "Web Apps",
    status: "Current Build",
    featured: false,
    image: "/projects/portfolio.svg",
    imageAlt: "Preview frame of Krushi Amrutiya dark luxury portfolio",
    description:
      "This redesigned developer portfolio combining dark glassmorphism, smooth motion choreography, and a secure Resend-powered contact API.",
    longDescription:
      "Built from the ground up to replace an earlier basic layout with a restrained, typography-led visual system. Features responsive navigation, honest skill categorization, accessible modals, custom 404 routing, and server-side validated email delivery.",
    highlights: [
      "Obsidian & champagne-gold editorial design system",
      "Centralized data configuration for easy updates",
      "Serverless Resend contact API with spam protection",
      "Accessible modals, keyboard nav, and custom 404 view",
    ],
    technologies: ["React", "Vite", "Framer Motion", "Resend API"],
    liveUrl: null, // TODO: Add your deployed portfolio URL here
    githubUrl: "https://github.com/amrutiyakrushi-code",
  },
  {
    id: "echo",
    index: "04",
    title: "ECHO",
    subtitle: "Editorial Website Concept",
    category: "Concepts",
    status: "Design Study",
    featured: false,
    image: "/projects/echo.svg",
    imageAlt: "Preview frame of ECHO black and gold editorial typography study",
    description:
      "An obsidian-and-gold editorial website concept crafted with pure HTML, CSS, and JavaScript to practise high-contrast typography and spacing.",
    longDescription:
      "A visual craft exercise focused on restraint, serif-plus-mono typographic hierarchy, and balanced dark negative space built strictly with core web fundamentals.",
    highlights: [
      "Matte dark surface palette with muted gold accents",
      "Editorial serif, sans, and monospace pairing",
      "Crafted using vanilla HTML, CSS, and JavaScript",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/amrutiyakrushi-code",
  },
  {
    id: "shopping-website",
    index: "05",
    title: "Shopping Website",
    subtitle: "E-Commerce Learning Build",
    category: "Concepts",
    status: "Learning Project",
    featured: false,
    image: "/projects/shopping.svg",
    imageAlt: "Preview frame of responsive shopping storefront concept",
    description:
      "An interactive storefront learning project featuring responsive product cards and live client-side add-to-cart state transitions.",
    longDescription:
      "Built to strengthen DOM state handling, responsive grid layouts, and shopping bag total calculations. Open the project details modal to test the interactive mini-bag demo.",
    highlights: [
      "Responsive multi-column product showcase layout",
      "Interactive add-to-cart, count, and reset state",
      "Live interactive demo embedded inside project modal",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/amrutiyakrushi-code",
    hasCartDemo: true,
  },
];

export const DEMO_SHOP_ITEMS = [
  { id: "notebook", name: "Minimal Grid Notebook", price: 650 },
  { id: "lamp", name: "Brushed Brass Desk Lamp", price: 2400 },
  { id: "mug", name: "Matte Ceramic Mug", price: 540 },
];

/**
 * JOURNEY TIMELINE
 * No fabricated years or dates — ordered cleanly by progression phase.
 */
export const JOURNEY = [
  {
    phase: "Phase 01",
    tag: "Education",
    title: "Beginning B.Tech CSE at CHARUSAT",
    description:
      "Started my undergraduate degree in Computer Science and Engineering at Charotar University of Science and Technology, Gujarat — currently in First Year, Semester 2.",
  },
  {
    phase: "Phase 02",
    tag: "Core Logic",
    title: "Learning Programming Fundamentals",
    description:
      "Practising structured problem-solving, control flow, memory thinking, and object-oriented basics using C (GCC/MinGW) and Java.",
  },
  {
    phase: "Phase 03",
    tag: "Frontend",
    title: "Learning Web Development",
    description:
      "Building fluency in semantic HTML, modern CSS layout systems, responsive typography, and interactive JavaScript.",
  },
  {
    phase: "Phase 04",
    tag: "First Builds",
    title: "Creating Personal Website Projects",
    description:
      "Applied core fundamentals to hands-on design and state projects including the ECHO editorial concept and an interactive shopping storefront.",
  },
  {
    phase: "Phase 05",
    tag: "Present · Live",
    title: "Publishing Projects & Exploring Full-Stack",
    description:
      "Shipped my first live web app (Krushi Trader) on Vercel, redesigned this portfolio with React and a Resend email API, and began exploring PennyWise with Vite, Supabase, and SQL.",
  },
  {
    phase: "Phase 06",
    tag: "Ahead",
    title: "Future Development Goals",
    description:
      "Deepening React, Next.js, database design, and backend APIs — moving toward production full-stack applications and collaborative software engineering.",
  },
];

/**
 * ACHIEVEMENTS
 * Strictly verified items only.
 * Any category with `items: []` is AUTOMATICALLY HIDDEN on the website
 * so no empty placeholder cards or fabricated entries ever appear.
 */
export const ACHIEVEMENT_CATEGORIES = [
  {
    id: "published",
    title: "Projects Published",
    icon: "globe",
    items: [
      {
        title: "Krushi Trader — Live on Vercel",
        meta: "Verified Public Deployment",
        description:
          "Successfully moved from local code to a live, publicly accessible Vercel deployment.",
        link: "https://krushi-trader-7o6y.vercel.app/",
        linkLabel: "Visit Live App",
      },
      {
        title: "Active GitHub Portfolio",
        meta: "Version Control & Builds",
        description:
          "Documented multiple web and programming projects including PennyWise, ECHO, Shopping Website, and this redesigned portfolio.",
        link: "https://github.com/amrutiyakrushi-code",
        linkLabel: "View GitHub",
      },
    ],
  },
  {
    id: "technical",
    title: "Technical Accomplishments",
    icon: "code",
    items: [
      {
        title: "Full-Stack Contact API Architecture",
        meta: "Backend Integration",
        description:
          "Implemented server-side validation, spam protection, rate limiting, and Resend email integration via a serverless API route.",
        link: null,
        linkLabel: null,
      },
      {
        title: "Interactive Client-Side State",
        meta: "Core Frontend Craft",
        description:
          "Built live add-to-cart interactions, accessible modal flows, and responsive editorial grids without bloated templates.",
        link: null,
        linkLabel: null,
      },
    ],
  },
  {
    id: "academic",
    title: "Academic Milestone",
    icon: "award",
    items: [
      {
        title: "B.Tech in Computer Science & Engineering",
        meta: "CHARUSAT · First Year, Semester 2",
        description:
          "Currently building foundational computer science knowledge at Charotar University of Science and Technology, Gujarat, India.",
        link: null,
        linkLabel: null,
      },
    ],
  },
  // Empty verified categories remain hidden automatically until you add real entries:
  {
    id: "certifications",
    title: "Certifications",
    icon: "badge",
    items: [], // TODO: Add real verified certificates here when earned
  },
];
