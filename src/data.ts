export const profile = {
  name: 'Mohamed Taher Ben Slama',
  email: 'medtaherbenslama007@gmail.com',
  github: 'https://github.com/MedTaherBs',
  linkedin: 'https://www.linkedin.com/in/med-taher-ben-slama-b42b1828b/',
  cv: '/Mohamed-Taher-Ben-Slama-CV.pdf',
};

export type Result = { label: string; before?: string; after: string };

export type Product = {
  id: string;
  name: string;
  url: string;
  domain: string;
  shot: string;
  kind: string;
  role: string;
  dates: string;
  stack: string[];
  built: string[];
  results: Result[];
};

export const products: Product[] = [
  {
    id: 'sdrcloud',
    name: 'SDRCloud',
    url: 'https://sdrcloud.ai',
    domain: 'sdrcloud.ai',
    shot: '/shots/sdrcloud.webp',
    kind: 'Autonomous AI sales agents that find, email and follow up with leads. Multi-tenant, in production and generating revenue.',
    role: 'Founding engineer',
    dates: 'Feb 2026 – now',
    stack: ['TypeScript', 'Next.js', 'Convex', 'Vertex AI', 'Stripe', 'Nylas'],
    built: [
      'The campaign engine that runs many AI agents at once. Each campaign gets its own time budget, leads are claimed under a lease, a circuit breaker pauses sending when the email provider fails, and no lead is ever emailed twice.',
      'The credit and billing system: per-SKU pricing, organization credit pools, credits held while an AI job runs and settled when it ends, an append-only ledger, and Stripe refunds and disputes.',
      'A redesign of how a lead moves through the sales funnel. I audited every place that wrote lead state, pinned the behavior with tests, and gave it one owner so a won deal can no longer slip backwards.',
      'Notifications, the microsite builder used in outreach, and human review of AI-written drafts.',
    ],
    results: [
      { label: 'Commits since the first one', after: '720+' },
      { label: 'Architecture decision records written', after: '4' },
      { label: 'Test files added', after: '100+' },
    ],
  },
  {
    id: 'voce',
    name: 'VOCE',
    url: 'https://voce.com',
    domain: 'voce.com',
    shot: '/shots/voce.webp',
    kind: 'A publishing platform where experts write with AI help, and brands and agencies manage their writers and syndicate articles.',
    role: 'Software engineer',
    dates: 'Sep 2026 – now',
    stack: ['Next.js 16', 'Convex', 'Stripe', 'Playwright', 'GTM'],
    built: [
      'Found why 44 pages were being served empty to the browser and fixed it, then cut 63 KB of JavaScript from every page and added CI checks so it stays fast.',
      'Technical SEO: only the real domain is indexed, location and Q&A pages render on the server, and sitemaps are split and dated correctly.',
      'Permissions for brands and agencies, checked by one test against every function, plus safer Stripe upgrades and a journal for every money movement.',
    ],
    results: [
      { label: 'First contentful paint', before: '4.1 s', after: '1.7 s' },
      { label: 'Largest paint on /pricing', before: '4.5 s', after: '2.1 s' },
      { label: 'Pages served empty', before: '44', after: '0' },
      { label: 'Google clicks per day', after: '2.9×' },
    ],
  },
  {
    id: 'ayr',
    name: 'Ayr Wellness',
    url: 'https://ayrwellness.com',
    domain: 'ayrwellness.com',
    shot: '/shots/ayr.webp',
    kind: 'The rebranded website of a multi-state US cannabis retailer, with about 100 stores across 7 states.',
    role: 'Lead engineer, SEO and rebrand',
    dates: 'Jul 2026 – now',
    stack: ['Next.js 16', 'Contentful', 'Cloudflare Workers', 'Azure'],
    built: [
      'The multi-state structure of the new site: one place that knows each state’s rules, and store pages checked by tests for every store.',
      'SEO at the edge: a Cloudflare Worker adds search data to the third-party shop pages, lets search engines past the age check, and redirects closed or moved stores.',
      'A daily job that reads real-user speed data and opens a ticket for every regression.',
    ],
    results: [
      { label: 'Google search clicks, 28 days', before: '283,675', after: '324,136' },
      { label: 'Store-locator traffic', after: '+72%' },
    ],
  },
];

export const practices = [
  { name: 'Circuit breakers and bulkheads', body: 'One failing provider or campaign should never stop the others.' },
  { name: 'Ledgers, not balances', body: 'Money and credits move as append-only rows that can be audited and reconciled.' },
  { name: 'One owner per piece of state', body: 'State machines with a single writer, enforced by lint rules and tests.' },
  { name: 'Decisions written down', body: 'An ADR before a big change, characterization tests before a refactor, CI gates after it.' },
];

export type Project = { name: string; blurb: string; stack: string[]; year: string; href?: string; image?: string; cover?: string };

export const projects: Project[] = [
  {
    name: 'HelpHub',
    blurb: 'A support chatbot that answers from a company’s own FAQ data, with the sources shown for every answer.',
    stack: ['Python', 'Flask', 'React', 'Gemini', 'FAISS'],
    year: '2025',
    href: 'https://github.com/MedTaherBs/HelpHub',
    image: '/helphub_thumbnail.png',
  },
  {
    name: 'Task recommendation',
    blurb: 'Digixi internship. Splits a project into tasks, scores how hard each one is, and suggests who should take it.',
    stack: ['Python', 'NLP', 'scikit-learn'],
    year: '2025',
    image: '/DIGIXI_thumbnail.png',
  },
  {
    name: 'Network traffic analytics',
    blurb: 'Tunisie Telecom internship. A dashboard for network service quality over large datasets.',
    stack: ['Node.js', 'React', 'Chart.js'],
    year: '2024',
    href: 'https://github.com/MedTaherBs/traffic-insights',
    image: '/DataTraffic_thumbnail.png',
  },
  {
    name: 'IoT RAG',
    blurb: 'Ask in plain language and it acts on the room: lights on, temperature down.',
    stack: ['TypeScript', 'Gemini', 'RAG'],
    year: '2026',
    href: 'https://github.com/MedTaherBs/IOT-RAG-LLMS',
    cover: '> turn the lights off in the office\n✓ office.lights = off\n> make it 21°\n✓ office.temp = 21',
  },
  {
    name: 'Triple Agents',
    blurb: 'Learning agentic design patterns by building them, and testing system designs for multi-agent flows.',
    stack: ['TypeScript', 'LLM agents'],
    year: '2026',
    href: 'https://github.com/MedTaherBs/triple-agents-flow',
    cover: 'planner  → task #12\nworker   → draft ready\nreviewer → 2 changes\nworker   → done ✓',
  },
  {
    name: 'Foody',
    blurb: 'A restaurant management app for menus, orders and customers.',
    stack: ['Spring Boot', 'Angular', 'MySQL'],
    year: '2025',
    href: 'https://github.com/MedTaherBs/FoodyApp',
    image: '/foody_thumbnail.png',
  },
  {
    name: 'SmartCare',
    blurb: 'A healthcare web app with appointment booking, patient records and AI health advice.',
    stack: ['PHP', 'JavaScript', 'MySQL'],
    year: '2024',
    image: '/smartCare_thumbnail.png',
  },
];

export const skills: [string, string][] = [
  ['Languages', 'TypeScript, JavaScript, Python, SQL, Java, C#, Kotlin, PHP'],
  ['Web', 'React, Next.js, Node.js, Convex, Tailwind, GraphQL, FastAPI, Spring Boot'],
  ['AI', 'AI agents, multi-agent systems, Vertex AI (Gemini), RAG, embeddings, human-in-the-loop'],
  ['Systems', 'Event-driven design, state machines, idempotency, ledgers, RBAC, multi-tenancy'],
  ['Cloud', 'GCP, Azure, Cloudflare Workers, Docker, GitHub Actions'],
  ['Quality', 'Vitest, Playwright, Core Web Vitals, technical SEO'],
  ['Tools', 'Claude Code (hooks, sub-agents, skills), Cursor, MCP, Linear, PostHog'],
];

export const education = [
  { what: 'Engineering degree in software engineering', where: 'ISIMS, Sfax', when: '2023 – 2026' },
  { what: 'Preparatory cycle in maths, physics and CS', where: 'Sfax', when: '2021 – 2023' },
];

export const awards = [
  { what: 'TCPC finalist, 15th', when: '2025' },
  { what: 'TCPC finalist, 19th', when: '2026' },
  { what: '2nd place, Solve IT 2.0 (IEEE CS)', when: '2025' },
  { what: '2nd place, Code Break Contest', when: '2024' },
];
