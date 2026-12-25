// ─────────────────────────────────────────────────────────────────────────────
//  THE MOTHER SOURCE
//  Every surface (this site, /kit copy blocks, LinkedIn, Malt, Upwork) is a
//  projection of this file. Change a fact here, then propagate, never the
//  other way round. /kit keeps the hand-written EN/FR prose used to paste into
//  each platform; the structured facts below are what the prose must agree with.
// ─────────────────────────────────────────────────────────────────────────────

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// One title on every surface since 2026-11-26 (site, CV, share images, LinkedIn banner). Never "Senior".
// Roles stay per position (Co-Founder & CTO of Piktechs, etc.).
const title = { en: 'Software & AI Engineer · Full-Stack, LLM Systems, Agents', fr: 'Ingénieur logiciel et IA · full-stack, systèmes LLM, agents' };

export const identity = {
  name: 'El Mahdi Moubarak',
  // deliberately different on Fiverr and Upwork, where the public first name is "Adam"
  publicNames: { site: 'El Mahdi Moubarak', linkedin: 'El Mahdi MOUBARAK', malt: 'El Mahdi M.', upwork: 'Adam M.', fiverr: 'Adam' },
  title,
  // same as `title`; kept as its own key because /cv and the knowledge base read it
  cvTitle: title,
  // no trailing period: the home hero adds it
  headline: { en: 'I build SaaS products, LLM features and browser agents, and ship them to production', fr: 'Je conçois des SaaS, des fonctionnalités LLM et des agents navigateur, et je les mets en production' },
  // no public city since 2026-11-26: the site shows the country only.
  // Kept as a key because the knowledge base reads it; past places (IMT Nord Europe, ALTAO, Worldline) stay on their entries.
  city: null,
  location: { en: 'France · Remote worldwide, open to hybrid', fr: 'France · télétravail (monde entier), hybride possible' },
  email: 'elmahdi@moubarak.dev',
  website: 'https://moubarak.dev/',
  linkedin: 'https://linkedin.com/in/el-mahdi-moubarak',
  github: 'https://github.com/emoubarak',
  calendly: 'https://calendly.com/moubarakelmahdipro/',
  languages: { en: 'French (native) · English (C1, TOEIC) · Spanish (professional)', fr: 'Français (natif) · Anglais (C1, TOEIC) · Espagnol (professionnel)' },
  // first production work in 2019 (Worldline internship); internships and work alongside the 2022 degree included.
  // Public copy gives each role its dates (no "since 2019" since 2026-12-03), never a year count a reader would recompute from the degree date.
  experienceSince: 2019,
  domains: { en: 'healthcare, fintech and cybersecurity', fr: 'santé, fintech et cybersécurité' },
  rates: { maltDaily: '550 €/day', upworkHourly: '$55/hr' },
  availability: { en: 'more than 30 h/week · remote worldwide; hybrid and other arrangements open to discussion', fr: 'plus de 30 h/semaine · télétravail dans le monde entier ; hybride et autres formules à discuter' },
  clientSectors: { en: 'IT & digital services · software publishers · healthcare providers · banking & financial services', fr: 'services numériques et IT · édition de logiciels · fournisseurs de soins de santé · banques et services financiers' },
  entryOffer: { en: 'a paid audit or a 5-10 day proof of concept with one measurable deliverable', fr: 'un audit payant ou une preuve de concept de 5 à 10 jours, avec un livrable mesurable' },
};

// Read by the knowledge base only. The two pre-rollout estimates (ALTAO savings, Worldline speed) left every public
// text on 2026-12-12, with most figures: Mehdi explains them in interviews.
export const proof = [
  { claim: { en: 'Medical platform for hospitals, sole engineer: 5,000+ documents processed.', fr: "Plateforme médicale pour hôpitaux, seul ingénieur : 5 000+ documents traités." }, source: 'ALTAO Santé' },
  { claim: { en: 'Security Rating®, a cyber-rating SaaS used by 200+ organizations.', fr: 'Security Rating®, SaaS de cyber-notation utilisé par 200+ organisations.' }, source: 'Board of Cyber' },
  { claim: { en: "Agentic QA with jev-ultrafast, Browser Use's browser agent: permanent checks on what each plan unlocks and who can do what, each one decided by a SQL query on the database.", fr: "QA par agent navigateur avec jev-ultrafast, l'agent navigateur de Browser Use : des vérifications permanentes sur ce que débloque chaque offre et qui a le droit de faire quoi, chacune tranchée par une requête SQL sur la base." }, source: 'Piktechs' },
  { claim: { en: 'AI card scanner: of four candidate vision models, two obeyed a prompt-injection card and one errored; the fallback is the one that resisted.', fr: "Scanner de cartes IA : sur quatre modèles de vision candidats, deux ont obéi à une carte piégée par injection de prompt et un a planté ; le repli est celui qui a résisté." }, source: 'Piktechs' },
  { claim: { en: 'Paper trading only: ~12,000 simulated trades across 75 strategy configurations (strategy, coin, time frame), settled against the Chainlink oracle; no edge after fees.', fr: "En paper trading seulement : ~12 000 trades simulés sur 75 configurations (stratégie, crypto, durée), réglés contre l'oracle Chainlink ; aucun avantage après frais." }, source: 'Polymarket Up/Down Lab' },
  // PDFold (archived, no paying user) left on 2026-11-26; Mon Jouet Montessori came back the same day with its figures
  // (emoubarak.github.io-runs/affirmations-cv.md); /kit keeps both projects.
  { claim: { en: "Paid corporate AI training: two sessions, in French and English, with a public testimonial from the company's Chief People Officer.", fr: "Formation IA en entreprise, payée : deux sessions, en français et en anglais, avec un témoignage public de la DRH." }, source: 'DRIVECO' },
];

// How I work with AI: principles, each with the place where a reader can check it.
// No vanity numbers here on purpose: the proof is the linked work, not a count.
// Off /cv and /kit since 2026-12-12 (short texts, nothing that reads like a justification); the knowledge base still reads it.
export const aiApproach = {
  intro: { en: "Six rules I follow when I build with AI, each with a link to the work that shows it." },
  // /cv shows these next to the Piktechs entry, which carries the "SQL query decides pass or fail" wording:
  // principle 1 describes the same check without repeating it.
  principles: [
    {
      title: 'Done means I saw it work',
      text: "Before I call a task done, I check it on the product: screenshots at the screen widths people use, and a browser agent that signs in to the test app as a given kind of user. A query on the database then checks the result.",
      proof: { label: 'Case study: account-state-check', href: '/blog/case-study-jev-check' },
    },
    {
      title: 'An AI feature starts with its threat model',
      text: "A model can read text written by an attacker: a business card, an email, a web page. Before writing the prompt, I list what the feature must never do, then pick the model that passes those tests.",
      proof: { label: 'Case study: the AI card scanner', href: '/blog/case-study-ai-card-scanner' },
    },
    {
      title: 'Extra checks where a bug would go unnoticed',
      text: "On Piktechs, every code change runs the unit and Playwright tests in CI, and only I approve a release to production. Billing, permissions and anything touching another account's data also get mandatory checks and a review by a different model from the one that wrote the code.",
      proof: { label: 'Case study: Piktechs', href: '/blog/case-study-piktechs' },
    },
    {
      title: 'Measure before believing',
      text: "Models give different answers to the same prompt, and backtests overstate results. I repeat each test many times, test out of sample and try to break a result before I trust it. My Polymarket research found no tradable edge; the repository publishes the method and the results.",
      proof: { label: 'Polymarket Up/Down Lab', href: 'https://github.com/emoubarak/polymarket-updown-lab' },
    },
    {
      title: 'Put each correction where the next session reads it',
      text: "I write each correction into a file the next agent session reads (a CLAUDE.md rule, a skill or a project memory), the narrowest one that works. If a written rule fails twice, I replace it with a hook that blocks the mistake.",
      proof: { label: 'Article: what I kept telling Claude', href: '/blog/what-i-kept-telling-claude' },
    },
    {
      title: 'Automate what I do twice',
      text: "I automate any task I have done twice. An agent runs alone only with an end condition, a budget, a way to check its own work and a way to reach me, and it stops to ask before spending beyond its budget, and before passwords, publishing, a production release or a deletion that cannot be undone.",
      proof: { label: 'Article: lazy by design', href: '/blog/lazy-by-design' },
    },
  ],
};

// Published publicly by the people quoted. Never paraphrased, never anonymised upward.
export const testimonials = [
  {
    quote: { en: 'Learning how to use AI effectively is becoming a real lever for efficiency and impact. During our ChatGPT Workshop, "Make AI work for you", we explored how AI can support us from the very first question to the automation of a complete business process. A big thank you to El Mahdi MOUBARAK for leading this insightful and energizing session. He brought both technical depth and a very practical mindset.' },
    author: 'Bérénice Harfouf-Ponthus', role: { en: 'Chief People Officer', fr: 'DRH' }, org: 'DRIVECO',
    source: 'LinkedIn', public: true,
  },
  {
    quote: { en: 'We trusted El Mahdi with the mobile app for our delivery service. He taught himself what he needed and built the app autonomously. I recommend him strongly.', fr: "Nous avons fait confiance à El Mahdi pour notre projet de développement de l'application mobile d'un service de livraison. Il a su se former et développer l'application mobile en autonomie. Je vous le recommande fortement !" },
    author: 'Leo Durfort', role: { en: 'CEO', fr: 'CEO' }, org: 'Deuspi',
    source: 'Malt', public: true,
  },
];

// The offer, as stated on Malt and Upwork. The homepage shows the first three.
export const services = [
  {
    title: "SaaS & Web Apps",
    description: "Your product from the spec to a first version in production: architecture, code and deployment, with one engineer on the whole stack.",
    audience: "For founders starting a product",
  },
  {
    title: "AI Automation & Agents",
    description: "AI agents and LLM workflows that take a manual task off your team: sorting incoming requests, updating the client record, drafting replies for you to review.",
    audience: "For teams that repeat the same task every day",
  },
  {
    title: "LLM Integration",
    description: "Data extraction from scans and PDFs, and OpenAI, Claude or Gemini models inside your existing product, with rate limits, a fallback model and evaluation in place.",
    audience: "For products that already have users and need an AI feature",
  },
  {
    title: "AI-Generated MVP Rescue",
    description: "An app built with Lovable, Bolt, Cursor or Claude Code that breaks in production: audit, security (auth, Supabase RLS, exposed API keys), refactoring, tests, deployment.",
    audience: "For founders whose prototype cannot ship",
  },
  {
    title: "Self-Hosted AI Agents",
    description: "Installing and securing agent runtimes on your own server or VPS (OpenClaw, Hermes Agent, GPT- and Claude-based agents, or a custom stack), wired into Slack, WhatsApp, Telegram, your CRM and Google Workspace, with custom skills and MCP.",
    audience: "For teams who want their agents on their own infrastructure",
  },
  {
    title: "Shopify Where It Gets Technical",
    description: "Custom apps, Liquid, checkout work, and order-to-fulfilment automation connecting Shopify to your factory, ERP, CRM or AI workflows.",
    audience: "For stores past what themes and plugins can do",
  },
  {
    title: "Corporate AI Training",
    description: "Hands-on AI sessions in French or English, built on your company's own processes, from the first prompt to automating a complete business process.",
    audience: "For companies onboarding their teams to AI",
  },
];

// Experiences, in the CV's order. Light markup, rendered on /cv: **bold** for a key phrase,
// ==text== for a result (accent colour). The knowledge base keeps ** and drops ==.
// `url` links the company name; `links` are the proofs shown under the role (case studies, store, testimonial).
export const experiences = [
  {
    // 2026-12-19: Piktechs, Amazzool, KSUR and EMM grouped in one block for recruiters (one story since March 2026
    // rather than four parallel jobs); each keeps its own title in `ventures`. LinkedIn (kit) keeps separate positions.
    company: "Own ventures",
    role: "Founder & CTO",
    period: "Mar 2026 – Present",
    location: "France · Remote",
    summary: "Since March 2026 I build my own products, as co-founder and CTO, and run the technical side of a web agency.",
    achievements: [],
    ventures: [
      {
        name: "Piktechs",
        since: "Mar 2026",
        url: "https://piktechs.com",
        role: "Co-Founder & CTO",
        summary: "B2B SaaS for field sales teams, in production: digital business cards (NFC/QR), lead capture, CRM sync and team workspaces.",
        achievements: [
          "**Designed the architecture and took it to production**: multi-tenant workspaces isolated by **Postgres row-level security**, web app and **Android app on Google Play**.",
          "**Live Stripe billing** with per-seat team plans: webhooks, plus a **daily reconciliation** that re-reads every live subscription to catch missed events.",
          "**AI business-card scanner** with a fallback model chosen through **prompt-injection tests**; a **browser agent** signs in to the test app as each kind of account, and a SQL query checks what it was allowed to do.",
        ],
        links: [
          { label: "Case study: Piktechs", href: "/blog/case-study-piktechs" },
        ],
      },
      {
        name: "Amazzool",
        since: "Nov 2026",
        url: "https://amazzool.com/en/",
        role: "Co-Founder & CTO",
        summary: "Mobile marketplace for Sudan and its diaspora (Nile Intelligence), before its public launch.",
        achievements: [
          "**Designed and built the product**: access rules enforced in **Postgres row-level security** and tested role by role, **Arabic right-to-left** interface with spelling-tolerant search, automated Android releases and a **tested backup restore**.",
        ],
      },
      {
        name: "KSUR",
        since: "Mar 2026",
        url: "https://www.agence-ksur.com/",
        role: "CTO",
        summary: "Web agency that helps small businesses go digital, in France and Morocco: websites, SEO and AI-search visibility (GEO), web apps and mobile apps.",
        achievements: [
          "I run the **technical side**: architecture, delivery and hosting of client projects; partner of THE ICON (Belgium).",
        ],
      },
      {
        name: "EMM",
        since: "Mar 2026",
        role: "Founder",
        summary: "My engineering company (SASU): web apps, SaaS and AI automation for founders, SMEs and agencies.",
        achievements: [
          "**browser-agents**, my own task runner: it runs AI browser agents on accounts that stay signed in, and hands over to me for logins and 2FA.",
        ],
      },
    ],
    stack: ["React", "TypeScript", "Supabase (Postgres, RLS, Edge Functions)", "Stripe", "Capacitor", "Playwright", "Python", "GitHub Actions", "Cloudflare Pages"],
  },
  {
    company: "DRIVECO",
    url: "https://www.driveco.com",
    role: "AI Trainer",
    period: "Jun 2026 – Jul 2026",
    location: "Paris (Hybrid)",
    summary: "AI training for the teams of DRIVECO, an electric-vehicle charging operator.",
    achievements: [
      "Designed and led **two ChatGPT workshops**, \"Make AI work for you\", in French and English, with hands-on exercises on connectors (Notion, Outlook, SharePoint, Slack) and custom GPTs.",
    ],
    links: [
      { label: "Public testimonial on LinkedIn", href: "https://www.linkedin.com/posts/el-mahdi-moubarak_merci-%C3%A0-toute-l%C3%A9quipe-driveco-de-mavoir-share-7480266785208926210-AIX7/" },
    ],
  },
  {
    company: "Board of Cyber",
    url: "https://www.boardofcyber.io",
    role: "Full-Stack Engineer",
    period: "Mar 2023 – Feb 2026",
    location: "Paris (Remote)",
    summary: "Mostly front-end, in a **team of 20 developers**, on Security Rating®, a SaaS cyber-rating platform used by ==200+ organizations==: client platform, back office and manager office.",
    achievements: [
      "Built **Angular components** and worked on the **Angular version upgrades** of a large codebase.",
      "Built a Python **vulnerability-scanning probe** on nmap that automated attack-surface data collection for the ratings.",
    ],
    stack: ["Angular", "TypeScript", "Python", "nmap", "Spectator", "Docker", "CI/CD"],
  },
  {
    company: "ALTAO Santé",
    url: "https://www.linkedin.com/company/altao---recherche-developpement-marketing-sante",
    role: "Full-Stack & AI Engineer",
    period: "Sep 2021 – Sep 2022",
    location: "Lille (On-site)",
    summary: "**Sole engineer** on a new medical platform that helps hospitals correct their discharge summaries: ==5,000+ documents processed==.",
    achievements: [
      "Ran requirement sessions with doctors, wrote the specs and designed the screens.",
      "Integrated the Data Science team's **ML prediction models** and rule engines.",
      "Deployed and monitored the AWS infrastructure (EC2, Route53, Amplify).",
    ],
    stack: ["Vue.js", "Django", "Python", "PostgreSQL", "AWS (EC2, Route53, Amplify)"],
  },
  {
    company: "Deuspi",
    url: "https://www.linkedin.com/company/deuspi/",
    role: "Mobile Software Engineer",
    period: "Mar 2021 – Jun 2021",
    location: "Lille (Remote)",
    summary: "**Sole mobile engineer** on the first version of a React Native grocery delivery app, transitioning the product from web-only to native mobile.",
    achievements: [
      "Built the whole front end from the designer's wireframes.",
      "Co-defined API contracts with the backend developer for real-time order tracking and inventory sync.",
    ],
    stack: ["React Native", "JavaScript", "REST APIs"],
  },
  {
    company: "Worldline",
    url: "https://worldline.com",
    role: "Full-Stack Engineer",
    period: "Apr 2019 – Aug 2019",
    location: "Seclin (On-site)",
    summary: "Internal tool for the R&D team to create, store and replay payment test sets over MQTT.",
    achievements: [
      "Designed and built the tool, which replaced test requests written by hand.",
    ],
    stack: ["Vue.js", "Spring Boot", "Java", "MQTT", "Docker"],
  },
];

export const education = [
  {
    degree: "Engineering Degree (Master's level) in CS, Networks & Telecoms",
    school: "IMT Nord Europe",
    period: "2017 – 2022",
    detail: "Lille, France.",
  },
  {
    degree: "Scientific Baccalaureate, Math Major",
    school: "Lycée Français International Louis-Massignon",
    period: "2017",
    detail: "AEFE network · Casablanca, Morocco.",
  },
];

export const certifications = [
  { name: 'TOEIC', provider: 'ETS', issued: 'December 2020' },
];

export const techGroups = [
  // 2026-11-26: only skills that a piece of work on the site or the CV shows (emoubarak.github.io-runs/affirmations-cv.md)
  { label: "AI & Automation", items: ["AI Agents", "Claude Code (skills, hooks, subagents, MCP)", "Browser agents & agentic QA (Browser Use, TypeSafe Jev)", "LLM APIs (OpenAI, Claude, Gemini, OpenRouter)", "LLM evaluation & prompt-injection testing", "Local LLMs (llama.cpp, GGUF)", "OCR & Vision pipelines"] },
  { label: "Web & Mobile Dev", items: ["TypeScript", "JavaScript", "Next.js", "React", "React Native", "Capacitor", "Angular", "Vue.js", "Node.js", "Python", "Django", "PostgreSQL", "Supabase"] },
  { label: "Cloud & DevOps", items: ["AWS (EC2, Route53, Amplify)", "Docker", "CI/CD", "Vercel"] },
  { label: "Payments & SEO", items: ["Stripe", "SEO"] },
  // spoken languages are in identity.languages, shown once in the /cv header
];

export const interests = [
  { title: "Guitar", detail: "17 years. Former VP of the Music Club at IMT Nord Europe." },
  { title: "Philosophy", detail: "Perception and the theory of knowledge." },
  { title: "Strength training", detail: "Weight training on a regular schedule." },
];

export const projectCategories = [
  { key: 'all', label: 'All' },
  { key: 'saas', label: 'SaaS' },
  { key: 'web-app', label: 'Web Apps' },
  // every card labelled "Open source" sits under this filter; "Research" keeps the two write-ups
  { key: 'open-source', label: 'Open source' },
  { key: 'research', label: 'Research' },
  { key: 'tool', label: 'Tools' },
  { key: 'e-commerce', label: 'E-commerce' },
  { key: 'website', label: 'Websites' },
  { key: 'agency', label: 'Agency' },
  { key: 'mobile', label: 'Mobile' },
];

// `categories` lists every filter a project shows under (first = main one, also exposed as `category`);
// `thumb` is the uniform card image (public/work/, built by scripts/thumbs.py) and `thumbAlt` describes it;
// `previews` are the tabs of the preview modal.
const allProjects = [
  {
    title: 'Piktechs',
    thumb: `${base}/work/piktechs.webp`,
    thumbAlt: 'Piktechs on a laptop and a phone: the web app dashboard and a published digital business card',
    subtitle: 'piktechs.com',
    // SaaS with a web app and an Android app: listed under the three filters
    categories: ['saas', 'web-app', 'mobile'],
    categoryLabel: 'SaaS',
    role: 'Co-Founder & CTO',
    description: 'B2B SaaS for field sales teams: digital business cards (NFC and QR), lead capture with an AI card scanner, CRM sync and team workspaces. Workspace isolation with Postgres row-level security, per-seat Stripe billing with webhooks and a scheduled reconciliation, and a scanner fallback model chosen through prompt-injection tests. Billing or permission changes require a review by a second model and my approval before production.',
    previews: [
      { label: 'Dashboard', src: `${base}/portfolio/piktechs-devices.webp` },
      { label: 'Live site', src: 'https://piktechs.com' },
    ],
    url: 'https://piktechs.com',
    tags: ['React', 'TypeScript', 'Supabase', 'Stripe', 'Vision LLM'],
  },
  {
    title: 'Amazzool',
    thumb: `${base}/work/amazzool.webp`,
    thumbAlt: 'Amazzool Google Play banner: buy and sell in Sudan, with the app home screen and a Cairo to Port Sudan delivery route',
    subtitle: 'amazzool.com',
    // Android app and web app (app.amazzool.com)
    categories: ['mobile', 'web-app'],
    categoryLabel: 'Mobile App',
    role: 'Co-Founder & CTO',
    description: 'Marketplace app for Sudan and its diaspora, from Nile Intelligence, which I co-founded and where I built the whole product: listings for goods, homes, vehicles and services, travelers who carry parcels between cities, in-app chat and a moderation back-office. Arabic first (right to left) and English, with search that finds Arabic words however they are spelled. Every access rule sits in Postgres row-level security and is tested per role. The web app is live; the Android app is in Google Play testing before the public launch.',
    // amazzool.com sends X-Frame-Options: DENY, so it cannot be previewed in an iframe.
    previews: [
      { label: 'Screens', src: `${base}/portfolio/amazzool-screens.webp` },
      { label: 'Store listing', src: `${base}/portfolio/amazzool-store.webp` },
      { label: 'Landing page', src: `${base}/portfolio/amazzool-landing.webp` },
    ],
    url: 'https://amazzool.com/en/',
    tags: ['React', 'Capacitor', 'Supabase', 'Arabic RTL'],
  },
  {
    title: 'PDFold',
    // out of the portfolio, home and CV on 2026-11-26 (emoubarak.github.io-runs/selection-2026-11-26.md); /kit keeps it
    hidden: true,
    thumb: `${base}/work/pdfold.webp`,
    thumbAlt: 'PDFold diagram: a scanned PDF goes through OCR, layout and Gemini passes and comes out as Markdown',
    subtitle: 'Archived project',
    categories: ['saas'],
    categoryLabel: 'SaaS',
    role: 'Founder',
    description: 'SaaS that converted PDFs to structured Markdown with two passes of a vision model (Gemini, then GPT through OpenRouter), in 11 languages.',
    previews: [
      { label: 'How it works', src: `${base}/portfolio/pdfold-illustration.webp` },
      { label: 'Motion design', src: `${base}/portfolio/pdfold-motion.mp4`, poster: `${base}/portfolio/pdfold-motion-poster.webp` },
      { label: 'Landing page', src: `${base}/portfolio/pdfold.png` },
    ],
    url: null,
    archived: true,
    tags: ['Next.js', 'TypeScript', 'Gemini API', 'Stripe'],
  },
  {
    title: 'AI Search Visibility Tracker',
    // out of the portfolio, home and CV on 2026-11-26 (emoubarak.github.io-runs/selection-2026-11-26.md); /kit keeps it
    hidden: true,
    thumb: `${base}/work/ai-visibility.webp`,
    thumbAlt: 'Tracker diagram: one prompt asked five times to ChatGPT, Perplexity, Gemini and AI Overviews, with mention counts and a weekly trend',
    subtitle: 'apify.com/emoubarak',
    // an Actor published on the Apify store, not a SaaS
    categories: ['tool'],
    categoryLabel: 'Apify Actor',
    role: 'Author',
    description: 'Apify Actor that measures how ChatGPT, Perplexity, Gemini and Google AI Overviews describe a brand. Each prompt is sampled several times per engine, with localized results, week-over-week tracking and an MCP endpoint for AI agents.',
    // apify.com sets frame-ancestors 'self', so it cannot be previewed in an iframe.
    previews: [
      { label: 'How it works', src: `${base}/portfolio/ai-visibility-illustration.webp` },
      { label: 'Store page', src: `${base}/portfolio/ai-visibility.webp` },
    ],
    url: 'https://apify.com/emoubarak/ai-search-visibility-tracker',
    tags: ['TypeScript', 'Node.js', 'MCP', 'GEO / AEO'],
  },
  {
    title: 'account-state-check',
    thumb: `${base}/work/jev-check.webp`,
    thumbAlt: 'Terminal output of an account-state-check audit: the agent reports done, the database check fails',
    subtitle: 'github.com/emoubarak/account-state-check',
    categories: ['open-source'],
    categoryLabel: 'Open source',
    role: 'Author · MIT',
    description: 'Open-source agent skill for Claude Code, Codex and OpenClaw: an AI browser agent signs in to a staging app as an account in a given state (free, paid, lapsed, team member, stranger) and follows a plain-English goal, then a SQL query on the database decides pass or fail. Built to catch what mocks miss: paywalls, roles and cross-account isolation disagreeing on a deployed app.',
    previews: [
      { label: 'What it catches', src: `${base}/portfolio/jev-check-audit.webp` },
      { label: 'Repository', src: `${base}/portfolio/jev-check.webp` },
    ],
    url: 'https://github.com/emoubarak/account-state-check',
    tags: ['Python', 'Browser agents', 'Agent skill', 'QA'],
  },
  {
    title: 'Hindsight',
    // out of the portfolio, home and CV on 2026-11-26 (emoubarak.github.io-runs/selection-2026-11-26.md); /kit keeps it
    hidden: true,
    thumb: `${base}/work/hindsight.webp`,
    thumbAlt: 'Claude Code session where Hindsight recalls a deploy command from an earlier session',
    subtitle: 'github.com/emoubarak/hindsight',
    categories: ['open-source'],
    categoryLabel: 'Open source',
    role: 'Author · MIT',
    description: 'Claude Code plugin that gives the agent a memory of every past session. Ask "do you remember how we deployed this?" and a hook searches the old transcripts by meaning and puts the best matches in context. Corrections you keep repeating are logged, and the plugin proposes each one as a hook, a skill or a CLAUDE.md rule; nothing is written before you say yes. Runs on your machine, with no server and no account.',
    // github.com sets X-Frame-Options: DENY, so the repo cannot be previewed in an iframe.
    previews: [
      { label: 'Recall in action', src: `${base}/portfolio/hindsight-demo.webp` },
      { label: 'How it works', src: `${base}/portfolio/hindsight-how.webp` },
      { label: 'Repository', src: `${base}/portfolio/hindsight-repo.webp` },
    ],
    url: 'https://github.com/emoubarak/hindsight',
    tags: ['Python', 'Claude Code plugin', 'Hooks', 'Semantic search'],
  },
  {
    title: 'Claude Skill Router',
    thumb: `${base}/work/skill-router.webp`,
    thumbAlt: 'Skill Router summary: the skills loaded for a prompt, and the share of needed skills rising from 57% to 84%',
    subtitle: 'github.com/emoubarak/claude-skill-router',
    categories: ['open-source'],
    categoryLabel: 'Open source',
    role: 'Author · MIT',
    description: 'A Claude Code hook that names the skills a prompt needs, from rules written in your own words, and a bench that replays your own sessions to measure it. On my setup, the share of needed skills loaded went from 57% to 84% on prompts the rules were never tuned on, for about 150 tokens and 20 ms per prompt.',
    previews: [
      { label: 'What it does', src: `${base}/portfolio/skill-router-illustration.webp` },
      { label: 'The write-up', src: `${base}/blog/claude-skills-that-actually-load.webp` },
    ],
    url: 'https://github.com/emoubarak/claude-skill-router',
    tags: ['Python', 'Claude Code hooks', 'Evaluation'],
  },
  {
    title: 'Voice Browser',
    // out of the portfolio, home and CV on 2026-11-26 (emoubarak.github.io-runs/selection-2026-11-26.md); /kit keeps it
    hidden: true,
    thumb: `${base}/work/jev-voice.webp`,
    thumbAlt: 'Voice Browser: a spoken Wikipedia request, the steps it runs and the extension panel with the answer',
    subtitle: 'github.com/emoubarak/voice-browser',
    categories: ['open-source'],
    categoryLabel: 'Open source',
    role: 'Author · MIT',
    description: 'Browser extension that carries out a spoken task in your own Chromium profile, already signed in to your accounts. Claude turns the sentence into one or two narrow goals, then jev-ultrafast, Browser Use\'s browser agent, acts one click or keystroke at a time, with no chrome.debugger and no remote-debugging port. A Wikipedia lookup takes 12 to 19 seconds from command to answer.',
    previews: [
      { label: 'How it works', src: `${base}/portfolio/jev-voice-illustration.webp` },
      { label: 'Architecture', src: `${base}/portfolio/jev-voice-arch.webp` },
      { label: 'Repository', src: `${base}/portfolio/jev-voice-repo.webp` },
    ],
    url: 'https://github.com/emoubarak/voice-browser',
    tags: ['Browser extension', 'Speech to text', 'Browser agents', 'Claude'],
  },
  {
    title: 'browser-agents',
    thumb: `${base}/work/browser-agents.webp`,
    thumbAlt: 'browser-agents back-office: a grid of browser profiles with their task counts',
    subtitle: 'github.com/emoubarak/browser-agents',
    categories: ['open-source', 'tool'],
    categoryLabel: 'Open source',
    role: 'Author · MIT',
    description: 'Task runner for browser agents. Each account gets its own persistent browser profile, logged in once by hand. Tasks are written in plain English from the terminal or a back-office, driven by any coding agent through one skill (Claude Code, Codex, opencode, pi, Antigravity) or by a built-in autopilot. When a site asks for a login, a captcha or a 2FA code, the task pauses and a phone notification opens the live browser; the agent resumes once that step is done.',
    previews: [
      { label: 'Profiles', src: `${base}/harness/browser-profiles.webp` },
      { label: 'How it works', src: `${base}/portfolio/jev-administrator-illustration.webp` },
    ],
    url: 'https://github.com/emoubarak/browser-agents',
    tags: ['Python', 'Browser agents', 'Containers', 'Agent skill'],
  },
  {
    title: 'KSUR',
    thumb: `${base}/work/ksur.webp`,
    thumbAlt: 'Home page of the KSUR agency site, in French, with its services menu and quote button',
    subtitle: 'agence-ksur.com',
    categories: ['agency'],
    categoryLabel: 'Agency',
    role: 'CTO',
    description: 'Web agency for small businesses, where I am CTO. It builds client websites, mostly in Morocco, plus La Réunion. Through a partnership with THE ICON, a Belgian marketing agency, KSUR also built THE ICON\'s website and the sites of several of its Belgian clients. I run the technical side, the delivery and the hosting.',
    // agence-ksur.com sets frame-ancestors 'self', so it cannot be previewed in an iframe.
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/ksur-home.webp` },
      { label: 'Showreel', src: `${base}/portfolio/ksur-showreel.mp4`, poster: `${base}/portfolio/ksur-showreel-poster.webp` },
    ],
    url: 'https://www.agence-ksur.com/',
    tags: ['Websites', 'E-commerce', 'Web apps', 'Hosting'],
  },
  {
    title: 'Polymarket Up/Down Lab',
    thumb: `${base}/work/polymarket.webp`,
    thumbAlt: 'Polymarket research summary: a Bitcoin up-or-down market and the equity curves of the paper-trading runs',
    subtitle: 'github.com/emoubarak/polymarket-updown-lab',
    categories: ['research'],
    categoryLabel: 'Research',
    role: 'Solo',
    description: 'A search for a trading edge on Polymarket\'s 5 and 15 minute binary crypto markets, in paper trading only: hypothesis, out-of-sample backtest, simulated trades against the live order books, then falsification. ~12,000 simulated trades across 75 strategy configurations (strategy, coin, time frame), settled against the Chainlink oracle. Result: no edge after fees; nearly every apparent edge came from a measurement artifact.',
    // github.com sets X-Frame-Options: DENY, so the repo cannot be previewed in an iframe.
    // The dashboard screenshot (portfolio/polymarket-dashboard.webp) was removed on 2026-11-26: it showed a real-money panel.
    previews: [
      { label: 'What it found', src: `${base}/portfolio/polymarket-illustration.webp` },
    ],
    url: 'https://github.com/emoubarak/polymarket-updown-lab',
    tags: ['Python', 'Backtesting', 'Paper trading', 'Out-of-sample tests'],
  },
  {
    // no model named here on purpose: the model behind it changes every few weeks (2026-12-13)
    title: 'Local AI Harness',
    thumb: `${base}/work/local-harness.webp`,
    thumbAlt: 'Dashboard of the harness: what is running now, and every app and agent with its status',
    subtitle: 'moubarak.dev/harness',
    categories: ['tool'],
    categoryLabel: 'Internal tool',
    role: 'Author',
    description: 'The complete setup my AI agents run on, on my own mini PC and GPU: local models next to Claude, scheduled routines, browser agents, shared memory and a dashboard to watch it all. Every tool calls the same local address, so the model behind it can change without touching them.',
    previews: [
      { label: 'Dashboard', src: `${base}/harness/overview.webp` },
      { label: 'Routines', src: `${base}/harness/routines-schedule.webp` },
    ],
    url: 'https://moubarak.dev/harness',
    tags: ['Local LLM', 'AI agents', 'Automation', 'Self-hosted'],
  },
  {
    title: 'LLM Bot',
    thumb: `${base}/work/llm-bot.webp`,
    thumbAlt: 'Signal group chat where the bot answers when called by name, next to the list of what it can do',
    subtitle: 'github.com/emoubarak/llm-bot',
    categories: ['open-source'],
    categoryLabel: 'Open source',
    role: 'Author',
    description: 'Bot for Signal group chats that also posts WhatsApp deploy notes, maintained since April 2026 and used by 7 people in one group since October 2026. Called by name in plain language, it summarizes what was said, transcribes voice notes, makes images, searches the web and posts reminders at the time you set. No message is lost while it restarts, and a reminder that came due meanwhile is posted when it is back. Runs in Docker on OpenRouter models, or on a local model with nothing leaving the machine.',
    previews: [
      { label: 'In a group', src: `${base}/portfolio/llm-bot-illustration.webp` },
      { label: 'Repository', src: `${base}/portfolio/llm-bot-repo.webp` },
    ],
    url: 'https://github.com/emoubarak/llm-bot',
    tags: ['Python', 'OpenRouter', 'Tool use', 'Docker'],
  },
  {
    title: 'CalcPit',
    // archived product, hidden from the site on 2026-11-25 (kept here for the kit and the knowledge base)
    hidden: true,
    thumb: `${base}/work/calcpit.webp`,
    subtitle: 'Archived project',
    categories: ['web-app'],
    categoryLabel: 'Web App',
    role: 'Founder',
    description: '87 free calculators for construction and landscaping (concrete, framing, roofing, electrical, HVAC) that give the quantity to order. Static site with no framework, every formula tested against hand-worked cases, and a link that shares each result with its numbers.',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/calcpit-home.webp` },
      { label: 'Concrete slab', src: `${base}/portfolio/calcpit-slab.webp` },
    ],
    url: null,
    archived: true,
    tags: ['JavaScript', 'Static site', 'SEO', 'Cloudflare'],
  },
  {
    title: 'Lumber Calculator',
    // archived product, hidden from the site on 2026-11-25 (kept here for the kit and the knowledge base)
    hidden: true,
    thumb: `${base}/work/lumber.webp`,
    subtitle: 'Archived project',
    categories: ['mobile'],
    categoryLabel: 'Android App',
    role: 'Founder',
    description: 'Android app with nine framing and sheet-goods calculators, built from the same tested formulas as the CalcPit calculators. It reads feet and inches as people type them (8\' 6 1/2"), saves results into jobs that export a material list, and works offline with no account and no network request.',
    previews: [
      { label: 'Screens', src: `${base}/portfolio/lumber-screens.webp` },
      { label: 'Job material list', src: `${base}/portfolio/lumber-job.webp` },
    ],
    url: null,
    archived: true,
    tags: ['React Native', 'Expo', 'Android', 'Offline'],
  },
  {
    title: 'Atandem Agency',
    thumb: `${base}/work/atandem.webp`,
    thumbAlt: 'Atandem home page: a dark scene with a tandem bike and the question: transformation or empathy?',
    subtitle: 'atandemagency.com',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work',
    description: 'Website for T&EM, an integrated agency in Vienna: a scroll-driven horizontal journey on the home page, an interactive 3D tandem bike on the contact page, and a small admin to add, hide or back up languages.',
    previews: [{ label: 'Live site', src: 'https://atandemagency.com' }],
    url: 'https://atandemagency.com',
    tags: ['Astro', 'Three.js', 'Scroll-driven', 'i18n'],
  },
  {
    title: 'Vyrion International Consulting',
    thumb: `${base}/work/vyrion.webp`,
    thumbAlt: 'Vyrion home page: Your business in China, from setup to execution, over a dark map of southern China',
    subtitle: 'vyrioncapital.com',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work · KSUR',
    description: 'For a consultancy that helps companies set up and operate in China, I run client acquisition through KSUR: the redesign of its trilingual site (English, French, Chinese), ads, automated social-media content, and the strategy around them (SEO, AI search, lead magnets such as a quiz on each service page that emails a checklist PDF). About ten clients signed since.',
    // vyrioncapital.com sends X-Frame-Options: DENY, so it cannot be previewed in an iframe.
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/vyrion-home.webp` },
      { label: 'Quiz & checklist', src: `${base}/portfolio/vyrion-quiz.webp` },
      { label: 'CINA directory', src: `${base}/portfolio/vyrion-cina.webp` },
    ],
    url: 'https://www.vyrioncapital.com',
    tags: ['Next.js', 'TypeScript', 'EN · FR · ZH', 'Lead magnets'],
  },
  {
    title: 'THE ICON',
    thumb: `${base}/work/the-icon.webp`,
    thumbAlt: 'THE ICON home page in black and white, headline in French: sell more online and in the field',
    subtitle: 'the-icon.be',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work',
    description: 'Website for THE ICON, a Belgian digital marketing and sales support agency: their services, three offer tiers, method and results, plus two calculators (ad ROI, lost leads).',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/the-icon-home.webp` },
      { label: 'Offers', src: `${base}/portfolio/the-icon-offres.webp` },
      { label: 'Live site', src: 'https://the-icon.be' },
    ],
    url: 'https://the-icon.be',
    tags: ['HTML / CSS / JS', 'Lead generation', 'Calculators'],
  },
  {
    title: 'Group BW Invest',
    // portfolio keeps three client sites and links to the agency page for the rest (2026-12-07); /kit keeps it
    hidden: true,
    // back on 2026-11-26: real agency clients, shown at Mehdi's request
    thumb: `${base}/work/groupbw.webp`,
    thumbAlt: 'Group BW Invest home page: a building under construction at sunset, headline in French: build, strengthen, raise',
    subtitle: 'groupbw.be',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work · with THE ICON',
    description: 'Website for a Belgian construction company (structural work, steel structures, building extensions), in French, English and Dutch, with a quote request that accepts building plans. Built for a client of THE ICON.',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/groupbw-home.webp` },
      { label: 'Live site', src: 'https://www.groupbw.be' },
    ],
    url: 'https://www.groupbw.be',
    tags: ['HTML / CSS / JS', 'FR · EN · NL', 'Quote form'],
  },
  {
    title: 'ID Advise',
    // portfolio keeps three client sites and links to the agency page for the rest (2026-12-07); /kit keeps it
    hidden: true,
    // back on 2026-11-26: real agency clients, shown at Mehdi's request
    thumb: `${base}/work/idadvise.webp`,
    thumbAlt: 'ID Advise home page: a modern house, headline in French: every trade of a project, one direction',
    subtitle: 'idadvise.com',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work · with THE ICON',
    description: 'Website for a Belgian general contractor that coordinates every trade on a building site, in French, English and Dutch: one page per trade, maintenance, job offers and a contact form. Built for a client of THE ICON.',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/idadvise-home.webp` },
      { label: 'Live site', src: 'https://www.idadvise.com' },
    ],
    url: 'https://www.idadvise.com',
    tags: ['HTML / CSS / JS', 'FR · EN · NL', 'Careers'],
  },
  {
    title: 'Forest Pneus',
    // portfolio keeps three client sites and links to the agency page for the rest (2026-12-07); /kit keeps it
    hidden: true,
    thumb: `${base}/work/forestpneus.webp`,
    thumbAlt: 'Forest Pneus home page: a car on a lift in the workshop, headline in French: your tyres and your car, in good hands',
    subtitle: 'forestpneus.be',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work · with THE ICON',
    description: 'Website for a tyre centre and garage in Brussels, open since 1991: online booking of free slots, tyre, service and advice pages, and 301 redirects from the old site. Built for a client of THE ICON.',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/forestpneus-home.webp` },
      { label: 'Live site', src: 'https://forestpneus.be' },
    ],
    url: 'https://forestpneus.be',
    tags: ['HTML / CSS / JS', 'PHP · SQLite', 'Online booking'],
  },
  {
    title: 'Meca Forest',
    // portfolio keeps three client sites and links to the agency page for the rest (2026-12-07); /kit keeps it
    hidden: true,
    thumb: `${base}/work/mecaforest.webp`,
    thumbAlt: 'Meca Forest home page: a car on a lift in a bright workshop, with the garage name',
    subtitle: 'mecaforest.be',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work · with THE ICON',
    description: 'Website for a car garage in Brussels (mechanics, diagnostics, electrics, bodywork, leasing cars), with online booking of free slots and calendar invites for the garage. Built for a client of THE ICON.',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/mecaforest-home.webp` },
      { label: 'Live site', src: 'https://mecaforest.be' },
    ],
    url: 'https://mecaforest.be',
    tags: ['HTML / CSS / JS', 'PHP · SQLite', 'Online booking'],
  },
  {
    title: 'Prestige Auto Ecoservice',
    // portfolio keeps three client sites and links to the agency page for the rest (2026-12-07); /kit keeps it
    hidden: true,
    // back on 2026-11-26: real agency clients, shown at Mehdi's request
    thumb: `${base}/work/prestige-auto.webp`,
    thumbAlt: 'Prestige Auto Ecoservice home page: BMW cars in the workshop, headline in French: car repair workshop',
    subtitle: 'prestige-auto-ecoservices.com',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work · KSUR',
    description: 'One-page site for a BMW and Mini repair workshop in Casablanca: services, customer reviews, opening hours and one-tap call.',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/prestige-auto-home.webp` },
      { label: 'Live site', src: 'https://prestige-auto-ecoservices.com' },
    ],
    url: 'https://prestige-auto-ecoservices.com',
    tags: ['HTML / CSS / JS', 'Local business'],
  },
  {
    title: 'Central Garage',
    // portfolio keeps three client sites and links to the agency page for the rest (2026-12-07); /kit keeps it
    hidden: true,
    // back on 2026-11-26: real agency clients, shown at Mehdi's request
    thumb: `${base}/work/central-garage.webp`,
    thumbAlt: 'Central Garage home page: the garage front in Le Port, headline in French: general mechanics in Le Port',
    subtitle: 'central-garage.re',
    categories: ['website'],
    categoryLabel: 'Website',
    role: 'Client work · KSUR',
    description: 'Website for a multi-brand garage in Le Port, La Réunion: services, opening hours, directions and appointment booking.',
    previews: [
      { label: 'Homepage', src: `${base}/portfolio/central-garage-home.webp` },
      { label: 'Live site', src: 'https://central-garage.re' },
    ],
    url: 'https://central-garage.re',
    tags: ['HTML / CSS / JS', 'Appointments'],
  },
  {
    title: 'Workshop Assistant',
    thumb: `${base}/work/workshop-assistant.webp`,
    thumbAlt: 'Workshop assistant diagram: the diagnostic tablet, the manufacturer software in virtual machines on one PC, ranked hypotheses and the workshop memory',
    subtitle: 'Central Garage · La Réunion',
    categories: ['tool'],
    categoryLabel: 'Client AI tool',
    role: 'Client work · KSUR',
    description: 'AI workshop assistant installed in a multi-brand garage in Le Port, La Réunion. Each tool gets its own Windows virtual machine, all on one PC: the workstation is built from its own scanners and software, and the number of machines follows its fleet. At Central Garage, an example with seven: ODIS for the VW group, DiagBox for PSA, XENTRY for Mercedes, PIWIS for Porsche, FORScan for Ford and Mazda, CLIP for Renault and Dacia, Autocom for the rest and trucks. a Claude-based assistant reads the diagnostic tablet\'s scans over the local network, ranks the fault hypotheses and names, for each one, the test that confirms it and the test that rules it out. Every solved fault is written back with its real cause, the measurement that proved it and the false leads, and that workshop memory is read again before the next diagnosis. In daily use since late November 2026; it also drafts the client PDF report, part diagrams and click-by-click screenshots.',
    previews: [
      { label: 'Overview', src: `${base}/portfolio/workshop-assistant-illustration.webp` },
      { label: 'The system', src: `${base}/portfolio/workshop-assistant-system.webp` },
      { label: 'Workshop memory', src: `${base}/portfolio/workshop-assistant-memory.webp` },
    ],
    url: 'https://www.agence-ksur.com/assistant-ia-garage',
    tags: ['Claude', 'QEMU / KVM', 'Autel diagnostics', 'Local memory'],
  },
  {
    title: 'Mon Jouet Montessori',
    // back on 2026-11-26 with Mehdi's figures: €18k revenue and 1,000+ orders in a year, then sold
    thumb: `${base}/work/montessori.webp`,
    thumbAlt: 'Mon Jouet Montessori home page: a wooden activity cube and the headline Toys that awaken your children',
    subtitle: 'mon-jouet-montessori.com',
    categories: ['e-commerce'],
    categoryLabel: 'E-commerce',
    role: 'Founder · sold',
    description: 'My own Shopify store of Montessori toys: a custom Liquid theme and a custom Shopify app for our own needs, grown through SEO and marketing to €18,000 in revenue and more than 1,000 orders in its first year, then sold.',
    previews: [{ label: 'Landing page', src: `${base}/portfolio/montessori.png` }],
    url: 'https://mon-jouet-montessori.com',
    tags: ['Shopify', 'Liquid', 'Shopify app', 'SEO'],
  },
  {
    title: 'Deuspi',
    thumb: `${base}/work/deuspi.webp`,
    thumbAlt: 'Mock-up of the delivery app: its landing page and the catalogue screen on a phone',
    subtitle: 'Confidential project',
    categories: ['mobile'],
    categoryLabel: 'Mobile App',
    role: 'Mobile Software Engineer',
    description: 'Grocery delivery mobile app with real-time geolocation, on the Uber model. I was the only mobile engineer on the first version, built in React Native from the designer\'s wireframes. Its CEO recommends my work publicly on Malt.',
    previews: [{ label: 'App screenshot', src: `${base}/portfolio/deuspi.png` }],
    url: null,
    tags: ['React Native', 'JavaScript'],
  },
  {
    title: 'Altao Discharge Summary Tool',
    thumb: `${base}/work/altao.webp`,
    thumbAlt: 'Mock-up of the recoding tool: a hospital stay with its diagnosis codes and the tariff before and after',
    subtitle: 'Confidential project',
    categories: ['web-app'],
    categoryLabel: 'Web App',
    role: 'Full-Stack Engineer',
    description: 'Web application that corrects discharge summaries (RSS, the French standardized format) for French hospitals, with ML models from ALTAO\'s data-science team. Built solo; 5,000+ documents processed.',
    previews: [
      { label: 'Recoding tool', src: `${base}/portfolio/altao-devices.webp` },
      { label: 'Full app', src: `${base}/portfolio/altao-mockup.webp` },
    ],
    url: null,
    tags: ['Vue.js', 'Django', 'PostgreSQL', 'AWS'],
  },
  {
    title: 'Worldline MQTT Tool',
    // out of the portfolio, home and CV on 2026-11-26 (emoubarak.github.io-runs/selection-2026-11-26.md); /kit keeps it
    hidden: true,
    thumb: `${base}/work/worldline.webp`,
    thumbAlt: 'Mock-up of the MQTT tool: a console to publish a message on a topic and trigger quick actions',
    subtitle: 'Confidential project',
    categories: ['web-app'],
    categoryLabel: 'Web App',
    role: 'Full-Stack Engineer',
    description: 'Web tool for an R&D team to create, store and replay payment test sets over MQTT, with message visualization, payload publishing and logging.',
    previews: [
      { label: 'MQTT debugger', src: `${base}/portfolio/worldline-devices.webp` },
      { label: 'Full app', src: `${base}/portfolio/worldline-mockup.webp` },
    ],
    url: null,
    tags: ['Vue.js', 'Spring Boot', 'MQTT'],
  },
];

// What the site shows: projects flagged hidden stay in the data, out of the pages.
// Display order (portfolio, CV): flagship product and the agent tools first, then client work, research,
// and older confidential work last (2026-11-26 selection).
const order = [
  'Piktechs', 'Amazzool', 'browser-agents', 'account-state-check', 'Claude Skill Router', 'KSUR',
  'Workshop Assistant',
  'Vyrion International Consulting', 'Mon Jouet Montessori', 'THE ICON', 'Atandem Agency',
  'Group BW Invest', 'ID Advise', 'Forest Pneus', 'Meca Forest', 'Prestige Auto Ecoservice', 'Central Garage', 'Polymarket Up/Down Lab', 'Local AI Harness',
  'LLM Bot', 'Altao Discharge Summary Tool', 'Deuspi',
];
const rank = (p) => { const i = order.indexOf(p.title); return i === -1 ? order.length : i; };
for (const p of allProjects) p.category = p.categories[0];
export const projects = allProjects.filter((p) => !p.hidden).sort((a, b) => rank(a) - rank(b));
