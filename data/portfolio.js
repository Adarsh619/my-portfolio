/* ==========================================================================
   CONTENT — edit everything about you here.
   Screenshots go in public/projects/ (see public/projects/README.md).
   ========================================================================== */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const RESUME_URL = `${BASE_PATH}/assets/Adarsh_Pradhan_Resume.pdf`;
/** Prefix a path under /public so it works on GitHub Pages sub-paths. */
export const asset = (path) => `${BASE_PATH}${path}`;

export const PERSON = {
  name: 'Adarsh Pradhan R',
  initials: 'AP',
  role: 'Frontend and Full-Stack Developer',
  headline: 'Full-stack developer building SaaS platforms, marketplaces and AI-powered apps that cite their sources, with TypeScript, React, Next.js, Node.js and PostgreSQL. I take products from database design to deployment, with tested code and clean, fast interfaces.',
  location: 'Bengaluru, India',
  availability: 'Open to full-stack developer roles · Bengaluru',
  email: 'adarshpradhan77@gmail.com',
  linkedin: 'https://linkedin.com/in/adarshpradhan02',
  github: 'https://github.com/Adarsh619',
  bio: 'I’m a Full-Stack Developer Intern at Nexvia Technologies. There I built and deployed a Multi-Tenant SaaS Project Management Platform and ShopSphere, a multi-vendor marketplace. Outside work I built and deployed PaperWeave, an AI research assistant. Earlier projects include Groundwork, a PDF assistant that cites its pages, Aizen Map, a Bengaluru discovery app live on Netlify, and this portfolio. I have a B.Tech in Computer Science, I’m pursuing an MCA, and I bring two years of experience in tech support and IT recruitment.',
};

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' }
];

export const HERO_WORDS = [
  ['Hi,'], ['I’m'], ['Adarsh.', 'accent'], ['I'], ['build']
];

export const HERO_ROTATE = ['SaaS platforms.', 'marketplaces.', 'AI-powered apps.', 'full-stack apps.'];

export const HERO_CHIPS = [
  { label: 'React', pos: 'chip-1' },
  { label: 'Next.js', pos: 'chip-2' },
  { label: 'TypeScript', pos: 'chip-3' },
  { label: 'Node.js', pos: 'chip-4' }
];

export const HERO_QUICK = [
  { label: 'Best project', title: 'Multi-tenant SaaS', target: 'work' },
  { label: 'Stack', title: 'Skills at a glance', target: 'skills' },
  { label: 'Background', title: 'Experience', target: 'experience' },
  { label: 'Documents', title: 'Resume', target: 'resume' },
  { label: 'Hiring?', title: 'Contact me', target: 'contact' }
];

export const STATS = [
  { value: 9, label: 'Projects built' },
  { value: 5, label: 'Live deployments' },
  { value: 526, label: 'Automated tests in my internship projects' },
  { value: 2, label: 'Certifications' }
];

/* images: files in public/projects/, first one is the card cover.
   liveUrl / codeUrl: set to null if there is no link. */
export const PROJECTS = [
  {
    slug: 'taskflow',
    name: 'Multi-Tenant SaaS Project Management Platform',
    title: 'TaskFlow: a Jira-style workspace for every company',
    tagline: 'A Jira-style workspace where every company gets its own boards, sprints and billing, kept fully separate from every other company.',
    year: 'Internship · Live',
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'React', 'BullMQ', 'Redis', 'Stripe', 'Docker'],
    problem: 'Teams need one place to plan and track work. A SaaS tool also has to keep each company’s data completely separate, give each person only the access their role allows, and charge for plans without double billing.',
    solution: 'My first internship project at Nexvia Technologies. Each company signs up and gets its own workspace with projects, drag-and-drop Kanban boards, sprints, custom workflows, an audit log, webhooks and Stripe subscription billing. Every request is checked against the company it belongs to, so one company can’t reach another’s data, even by guessing IDs. Try it with the demo login shown on the sign-in page.',
    highlights: [
      'Shared-schema multi-tenancy: every query is scoped to the workspace and every linked ID is validated against it',
      'Four roles per workspace (viewer, member, admin, owner), with pages that explain why an action isn’t allowed',
      'Drag-and-drop Kanban with optimistic updates, custom workflows whose allowed transitions are enforced by the API, and sprints',
      'Stripe Checkout and Customer Portal with signed webhooks that are safe against duplicate or late events, plus plan limits',
      'BullMQ and Redis jobs for HMAC-signed webhooks with retries and an SSRF guard, email reminders and weekly reports',
      'Append-only audit log with field-level diffs and CSV export',
      'Version 2.0 migrated the backend from Django/Python to Node.js, TypeScript and Prisma, keeping the same API and features',
      '197 backend tests at 96% coverage and 63 frontend tests. The CI/CD pipeline smoke-tests the full Docker stack, publishes images and deploys every tested push to Render'
    ],
    images: ['/projects/taskflow-1.png', '/projects/taskflow-2.png'],
    liveUrl: 'https://taskflow-fs04.onrender.com',
    codeUrl: 'https://github.com/Adarsh619/Rout_Adarsh_Pradhan_Capstone_Projects/tree/main/FS-04'
  },
  {
    slug: 'shopsphere',
    name: 'Multi-Vendor E-Commerce Marketplace',
    title: 'ShopSphere: many sellers, one cart, one checkout',
    tagline: 'An Amazon-style marketplace where shoppers buy from several stores in one checkout and every payment is split between the sellers.',
    year: 'Internship · Live',
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Elasticsearch', 'Prisma', 'Redis', 'Razorpay', 'AWS'],
    problem: 'Online marketplaces have to take one payment for items from many sellers, split it correctly, and pay each seller only once their part is delivered.',
    solution: 'My second internship project at Nexvia Technologies. Shoppers fill one cart from several stores and check out once; each store packs and ships its own part, and its share of the payment is held until delivery. Built as a typed Express API with PostgreSQL, Redis job queues and Elasticsearch search, live on Vercel and AWS.',
    highlights: [
      'One checkout across stores, with 15-minute stock holds and Razorpay payments (test mode)',
      'A split-and-escrow ledger: each store’s share is held until delivery, with refunds when a part is cancelled',
      'Typo-tolerant Elasticsearch search with filters across 214 products from 5 stores',
      'Direct-to-S3 image uploads, coupons, per-store invoice PDFs, verified reviews and admin analytics',
      '201 backend tests (93.5% coverage) and 65 frontend tests; load-tested live at 5,403 requests with 0 errors',
      'API, worker and databases on AWS EC2, frontend on Vercel, CI on GitHub Actions'
    ],
    images: ['/projects/shopsphere-1.png'],
    liveUrl: 'https://shopsphere-fs01.vercel.app',
    codeUrl: 'https://github.com/Adarsh619/Rout_Adarsh_Pradhan_Capstone_Projects/tree/main/FS-01'
  },
  {
    slug: 'paperweave',
    name: 'PaperWeave',
    title: 'Agentic GraphRAG research assistant',
    tagline: 'Ask about AI, computer science, physics or math research and get answers with verified citations, plus the knowledge graph behind them.',
    year: 'AI app · Live',
    tags: ['Python', 'FastAPI', 'LangGraph', 'Neo4j', 'Qdrant', 'Next.js', 'Groq'],
    problem: 'Research chatbots answer confidently but can’t show where a claim came from, and plain vector search can’t follow how papers build on each other.',
    solution: 'A research assistant that answers questions about AI, computer science, physics and math papers with verified citations, and shows the knowledge graph of papers and methods behind every answer.',
    highlights: [
      'A LangGraph agent that plans, retrieves (graph queries, hybrid search, live arXiv), checks its evidence and rewrites the query when the evidence is thin',
      'A knowledge graph of 9,153 papers across 30 topics: 88,968 citation links and 55,756 LLM-extracted methods, datasets and tasks in Neo4j',
      'Hybrid dense + BM25 search in Qdrant; answers stream with verified arXiv citations and an interactive graph view',
      'Beats vector-only RAG on 43 test questions: context recall 71% → 82%, citation recall 69% → 78%, comparisons 65% → 92%; declines off-topic questions',
      'Follow-up questions, a trends page, and saved example answers that work while the free-tier backend sleeps',
      '41 backend tests and CI on GitHub Actions; Next.js on Vercel, FastAPI on Render, Neo4j AuraDB and Qdrant Cloud'
    ],
    images: ['/projects/paperweave-1.png', '/projects/paperweave-2.png'],
    liveUrl: 'https://paperweave-woad.vercel.app',
    codeUrl: 'https://github.com/Adarsh619/paperweave'
  },
  {
    slug: 'groundwork',
    name: 'Groundwork',
    title: 'Chat with your own documents',
    tagline: 'A private AI assistant that answers from your PDFs and shows exactly which page each answer came from.',
    year: 'AI app',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'pgvector', 'Ollama'],
    problem: 'General chatbots can invent answers, and they can’t see private files. People need answers they can check.',
    solution: 'You upload a PDF. The app splits it into pages, finds the passages that match your question, and answers only from them. Every answer cites the file and page. If the document doesn’t contain the answer, the assistant says so instead of guessing.',
    highlights: [
      'Local RAG pipeline: page-aware chunking, 384-dimensional embeddings, PostgreSQL storage and cosine-similarity search',
      'Answers with filename and page citations, plus an “insufficient evidence” response',
      'Saved conversations and document-scoped chat, with Documents, General AI and Auto modes',
      'Row-level security and session checks so each user only sees their own files',
      'Automated regression tests'
    ],
    images: ['/projects/groundwork-1.png', '/projects/groundwork-2.png'],
    liveUrl: null,
    codeUrl: 'https://github.com/Adarsh619/RAG-Knowledge-Assistant'
  },
  {
    slug: 'financeflow',
    name: 'FinanceFlow',
    title: 'Personal finance dashboard',
    tagline: 'Track spending, budgets and savings goals, with charts built from your own transaction data.',
    year: 'Dashboard',
    tags: ['React', 'TypeScript', 'Vite', 'Recharts', 'pandas'],
    problem: 'Bank statements are hard to read, and budgeting apps often need an account login to show anything useful.',
    solution: 'A dashboard that works from a CSV export. It imports transactions, checks each row, skips duplicates, and turns the data into cash-flow charts, budgets and savings goals.',
    highlights: [
      'Transaction add, edit and delete, with budgets and savings goals',
      'Validated CSV import with duplicate detection',
      'Cash-flow charts with Recharts',
      'pandas analytics, Vitest unit tests and Playwright browser checks',
      'TypeScript REST functions. Cloud sync is still being verified.'
    ],
    images: ['/projects/financeflow-1.png'],
    liveUrl: null,
    codeUrl: null
  },
  {
    slug: 'portfolio',
    name: 'Developer Portfolio',
    title: 'This animated portfolio',
    tagline: 'The site you’re on: scroll-driven animation, an interactive hero and a quick-find menu, deployed automatically.',
    year: 'Portfolio',
    tags: ['Next.js 15', 'React 19', 'GSAP', 'Lenis', 'Motion', 'Canvas API'],
    problem: 'A CV on paper doesn’t show how you build. A portfolio should let a recruiter see the work and find what they need in seconds.',
    solution: 'A static Next.js site with smooth scroll-driven animation, an interactive hero, light and dark modes, and a quick-find menu so visitors can jump straight to a project, the resume or contact details.',
    highlights: [
      'Next.js App Router, exported as a static site and deployed to GitHub Pages through a GitHub Actions workflow (Netlify config included)',
      'GSAP ScrollTrigger and Lenis smooth scrolling, Motion layout transitions, a pointer-tilt hero photo inside an animated SVG orbit, and a custom canvas particle background',
      'Ctrl/Cmd+K quick navigation and an embedded resume viewer with PDF download',
      'One data file drives all projects, skills and experience'
    ],
    images: ['/projects/portfolio-1.png'],
    liveUrl: 'https://adarsh619.github.io/my-portfolio/',
    codeUrl: 'https://github.com/Adarsh619/my-portfolio'
  },
  {
    slug: 'aizen-map',
    name: 'Aizen Map',
    title: 'Discover places in Bengaluru',
    tagline: 'A linked map and list of cafés, food, malls and screenings across Bengaluru, with search, filters and your live location.',
    year: 'Maps · Live',
    tags: ['Next.js', 'TypeScript', 'Leaflet', 'Tailwind CSS', 'Netlify'],
    problem: 'Finding something nearby means jumping between maps, listings and event pages that don’t agree with each other.',
    solution: 'One page with a linked map and list. Pick All, Tonight or Explore, filter by category, neighbourhood or date, see what’s near you, save favourites, and only see events that are still on. Every listing links to its source, and it’s live on Netlify.',
    highlights: [
      'Linked Leaflet map and feed: selecting a pin or a card opens the same listing',
      'Search by place, category, neighbourhood or alias, with suggestions, category and date filters, and opt-in “Near me” geolocation',
      '61 curated picks across 20+ neighbourhoods, each with its source link and Google Maps directions for driving, transit or walking',
      'Time-aware events checked in Asia/Kolkata time: past events disappear on their own, even across midnight',
      'Favourites and the light/dark choice are saved in the browser, so there’s no account to create',
      'Responsive layout with an icon sidebar on desktop and a drawer plus feed/map switch on phones',
      'Keyboard controls, reduced-motion support, and clear fallback states when map tiles fail. No ratings are invented'
    ],
    images: ['/projects/aizen-map-1.png', '/projects/aizen-map-2.jpg', '/projects/aizen-map-3.jpg'],
    liveUrl: 'https://aizenmap.netlify.app',
    codeUrl: 'https://github.com/Adarsh619/Development-projects/tree/main/aizen-map'
  },
  {
    slug: 'promptlab',
    name: 'PromptLab',
    title: 'AI prompt playground',
    tagline: 'Write, reuse and test prompts with model settings and saved conversations.',
    year: 'AI tool',
    tags: ['Next.js', 'React', 'TypeScript', 'Supabase'],
    problem: 'Prompts get lost in chat history, and changing settings means starting over.',
    solution: 'A workspace for reusable prompts, model controls and saved chats, with accounts so work stays put.',
    highlights: [
      'Reusable prompts and model controls',
      'Browser-saved conversations',
      'Account flows with Supabase',
      'Authenticated OpenAI route (live AI is paused for now)'
    ],
    images: ['/projects/promptlab-1.png'],
    liveUrl: null,
    codeUrl: null
  },
  {
    slug: 'calorie-tracker',
    name: 'Calorie Tracker',
    title: 'Daily food and calorie log',
    tagline: 'Log meals, set a daily goal and see progress by date.',
    year: 'Utility',
    tags: ['React', 'Vite', 'JavaScript', 'localStorage'],
    problem: 'Calorie apps are often cluttered and push accounts before you can try them.',
    solution: 'A simple, fast log that saves in the browser. Add meals, edit them, set a goal and move between days.',
    highlights: [
      'Daily meal logs with editing and date navigation',
      'Calorie goals with input validation',
      'Data kept in the browser, no account needed'
    ],
    images: ['/projects/calorie-tracker-1.png'],
    liveUrl: null,
    codeUrl: null
  }
];

/* Tech stack shown as a logo grid. Logos live in public/icons/<icon>.svg.
   brand: logo colour (omit for black/white logos, which then follow the theme). group: used by the highlight filter. */
export const TECH_GROUPS = ['Frontend', 'Backend', 'Data', 'AI', 'Cloud', 'Testing'];

export const TECH = [
  { name: 'JavaScript', icon: 'javascript', group: 'Frontend', brand: '#F7DF1E' },
  { name: 'TypeScript', icon: 'typescript', group: 'Frontend', brand: '#3178C6' },
  { name: 'React', icon: 'react', group: 'Frontend', brand: '#61DAFB' },
  { name: 'Next.js', icon: 'nextdotjs', group: 'Frontend' },
  { name: 'Tailwind CSS', icon: 'tailwindcss', group: 'Frontend', brand: '#06B6D4' },
  { name: 'Vite', icon: 'vite', group: 'Frontend', brand: '#9135FF' },
  { name: 'TanStack Query', icon: 'reactquery', group: 'Frontend', brand: '#FF4154' },
  { name: 'HTML5', icon: 'html5', group: 'Frontend', brand: '#E34F26' },
  { name: 'CSS', icon: 'css', group: 'Frontend', brand: '#663399' },
  { name: 'GSAP', icon: 'gsap', group: 'Frontend', brand: '#0AE448' },
  { name: 'Three.js', icon: 'threedotjs', group: 'Frontend' },
  { name: 'Node.js', icon: 'nodedotjs', group: 'Backend', brand: '#5FA04E' },
  { name: 'Express', icon: 'express', group: 'Backend' },
  { name: 'Django', icon: 'django', group: 'Backend', brand: '#44B78B' },
  { name: 'FastAPI', icon: 'fastapi', group: 'Backend', brand: '#009688' },
  { name: 'Celery', icon: 'celery', group: 'Backend', brand: '#37814A' },
  { name: 'Python', icon: 'python', group: 'Backend', brand: '#3776AB' },
  { name: 'PostgreSQL', icon: 'postgresql', group: 'Data', brand: '#4169E1' },
  { name: 'MongoDB', icon: 'mongodb', group: 'Data', brand: '#47A248' },
  { name: 'Prisma', icon: 'prisma', group: 'Data' },
  { name: 'Redis', icon: 'redis', group: 'Data', brand: '#FF4438' },
  { name: 'Elasticsearch', icon: 'elasticsearch', group: 'Data', brand: '#00BFB3' },
  { name: 'Neo4j', icon: 'neo4j', group: 'Data', brand: '#4581C3' },
  { name: 'Qdrant', icon: 'qdrant', group: 'Data', brand: '#DC244C' },
  { name: 'Supabase', icon: 'supabase', group: 'Data', brand: '#3FCF8E' },
  { name: 'MySQL', icon: 'mysql', group: 'Data', brand: '#4479A1' },
  { name: 'OpenAI', icon: 'openai', group: 'AI' },
  { name: 'Codex', icon: 'codex', group: 'AI' },
  { name: 'Claude Code', icon: 'claude', group: 'AI', brand: '#D97757' },
  { name: 'Cursor', icon: 'cursor', group: 'AI' },
  { name: 'LangGraph', icon: 'langgraph', group: 'AI', brand: '#7FC8FF' },
  { name: 'Ollama', icon: 'ollama', group: 'AI' },
  { name: 'Docker', icon: 'docker', group: 'Cloud', brand: '#2496ED' },
  { name: 'AWS', icon: 'aws', group: 'Cloud', brand: '#FF9900' },
  { name: 'GitHub Actions', icon: 'githubactions', group: 'Cloud', brand: '#2088FF' },
  { name: 'nginx', icon: 'nginx', group: 'Cloud', brand: '#009639' },
  { name: 'Vercel', icon: 'vercel', group: 'Cloud' },
  { name: 'Render', icon: 'render', group: 'Cloud' },
  { name: 'Netlify', icon: 'netlify', group: 'Cloud', brand: '#00C7B7' },
  { name: 'Stripe', icon: 'stripe', group: 'Cloud', brand: '#635BFF' },
  { name: 'Razorpay', icon: 'razorpay', group: 'Cloud', brand: '#3395FF' },
  { name: 'pytest', icon: 'pytest', group: 'Testing', brand: '#0A9EDC' },
  { name: 'Vitest', icon: 'vitest', group: 'Testing', brand: '#6DA13F' },
  { name: 'Playwright', icon: 'playwright', group: 'Testing', brand: '#2EAD33' },
  { name: 'Git', icon: 'git', group: 'Testing', brand: '#F03C2E' },
  { name: 'GitHub', icon: 'github', group: 'Testing' }
];

export const TECH_ALSO = ['RAG', 'GraphRAG', 'Embeddings', 'Hybrid search', 'REST APIs', 'Prompt engineering', 'Java'];

/* "Currently building" panel in the About section (hidden while the list is empty). */
export const NOW_BUILDING = [];

export const EXPERIENCE = [
  {
    period: 'Oct 2026 – Present',
    location: 'Bengaluru',
    role: 'Full-Stack Developer Intern',
    company: 'Nexvia Technologies',
    summary: 'Building full-stack features end to end. Shipped two live platforms: a Multi-Tenant SaaS Project Management Platform (TaskFlow) with Node.js, TypeScript, React and Stripe billing, and ShopSphere, a multi-vendor marketplace with split payments, built on Node.js, PostgreSQL and Elasticsearch. Both have CI/CD pipelines and 526 automated tests between them.'
  },
  {
    period: 'Jul 2026 – Sep 2026',
    location: 'Bengaluru',
    role: 'IT Recruiter',
    company: 'BlueRose Technologies',
    summary: 'Sourced and screened technical candidates, coordinated interviews and supported onboarding.'
  },
  {
    period: 'Sep 2025 – Jul 2026',
    location: 'Bengaluru',
    role: 'Associate Staffing Specialist',
    company: 'FirstMeridian Global Services',
    summary: 'Managed IT recruitment workflows, including IBM client requirements, using Zoho and SAP Fieldglass.'
  },
  {
    period: 'Mar 2024 – Jan 2025',
    location: 'Bengaluru',
    role: 'CRM / Technical Support',
    company: 'Altruist Technologies Pvt. Ltd.',
    summary: 'Resolved Airtel Black tickets covering troubleshooting, service requests, escalations and billing or refund cases.'
  }
];

export const EDUCATION = [
  { period: '2026 – 2028 (pursuing)', title: 'Master of Computer Applications', org: 'Amity University Online' },
  { period: '2017 – 2021', title: 'B.Tech, Computer Science & Engineering', org: 'Pydah College of Engineering & Technology' }
];

export const CERTIFICATIONS = [
  { period: '2026', title: 'Claude Academy: Claude Code 101', org: 'Anthropic' },
  { period: '2026', title: 'Claude Academy: Claude 101', org: 'Anthropic' }
];

export const MARQUEE_ITEMS = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Django', 'Supabase', 'pgvector', 'Ollama', 'Docker', 'Playwright', 'Tailwind', 'GSAP', 'Three.js'];
