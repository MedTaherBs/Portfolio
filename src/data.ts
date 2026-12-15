export const profile = {
  name: 'Mohamed Taher Ben Slama',
  short: 'taher',
  role: 'Full stack software engineer',
  focus: 'AI agents · distributed systems · web performance',
  location: 'Tunis, Tunisia · remote for US teams',
  email: 'medtaherbenslama007@gmail.com',
  github: 'https://github.com/MedTaherBs',
  linkedin: 'https://www.linkedin.com/in/med-taher-ben-slama-b42b1828b/',
  cv: '/Mohamed-Taher-Ben-Slama-CV.pdf',
};

export type Diff = { label: string; before?: string; after: string };

export type Product = {
  id: string;
  name: string;
  kind: string;
  dates: string;
  commits: number;
  stack: string[];
  points: { title: string; body: string }[];
  diffs: Diff[];
};

export const employer = {
  title: 'Software Engineer & Architect',
  company: 'TSAgentics & experience.com',
  where: 'USA · remote',
  dates: '02/2026 – present',
};

export const products: Product[] = [
  {
    id: 'sdrcloud',
    name: 'SDRCloud',
    kind: 'Multi-tenant autonomous AI SDR platform, in production and generating revenue',
    dates: 'since 02/2026',
    commits: 720,
    stack: ['TypeScript', 'Next.js', 'Convex', 'Vertex AI', 'Stripe', 'Nylas'],
    points: [
      {
        title: 'Founding engineer',
        body: 'Built the core domains from the first commit (agents, campaigns, sending, templates, RBAC, organizations). Now owns major subsystems from ADR to UI.',
      },
      {
        title: 'Multi-agent campaign engine',
        body: 'A dispatcher gives each campaign its own time budget and failure domain. Leads are claimed under a lease, a circuit breaker pauses sending during provider outages, and idempotent sends mean no prospect is emailed twice.',
      },
      {
        title: 'Credit economy & billing',
        body: 'Per-SKU pricing, org credit pools, escrow holds for async AI jobs with a stale-hold reaper, an append-only ledger, and Stripe refunds and disputes.',
      },
      {
        title: 'Lead state machine redesign',
        body: 'Audited 92 write sites and pinned behavior with characterization tests, then gave lead state a single owner. A late event can no longer move the funnel backwards.',
      },
      {
        title: 'Notifications, AI content, human review',
        body: 'Persisted notifications behind a registry and a lint-enforced single writer. Microsite builder with one template grammar shared by web, backend and the video renderer, feeding the LLM decider agent.',
      },
    ],
    diffs: [
      { label: 'commits', after: '720+' },
      { label: 'ADRs authored', after: '4' },
      { label: 'test files added', after: '100+' },
      { label: 'lead write sites audited', after: '92' },
    ],
  },
  {
    id: 'voce',
    name: 'VOCE',
    kind: 'AI-assisted publishing platform for writers, brands and agencies',
    dates: 'since 09/2026',
    commits: 367,
    stack: ['Next.js 16', 'Convex', 'Stripe', 'Playwright', 'GTM'],
    points: [
      {
        title: 'Web performance',
        body: 'Fixed a partial-prerendering bailout that served 44 routes as empty shells, removed 63 KB gzip of eager JS per page, and added CI budgets so it stays fixed.',
      },
      {
        title: 'Technical SEO',
        body: 'Host-level indexing control, server-rendered location and Q&A pages, sharded sitemaps and post-deploy SEO checks in CI.',
      },
      {
        title: 'Authorization & billing',
        body: 'Turned a role audit into a decision table tested over every brand and agency function, closing about 10 access gaps. Frozen Stripe upgrade quotes and a money journal with daily reconciliation.',
      },
    ],
    diffs: [
      { label: 'first contentful paint', before: '4.1 s', after: '1.7 s' },
      { label: '/pricing LCP', before: '4.5 s', after: '2.1 s' },
      { label: 'empty-shell routes', before: '44', after: '0' },
      { label: 'Google clicks / day', after: '2.9x' },
    ],
  },
  {
    id: 'ayr',
    name: 'Ayr Wellness',
    kind: 'SEO strategy and full website rebrand for a multi-state US retailer',
    dates: 'since 07/2026',
    commits: 296,
    stack: ['Next.js 16', 'Contentful', 'Cloudflare Workers', 'Azure'],
    points: [
      {
        title: 'Lead engineer on the rebrand',
        body: '100 stores across 7 states: a multi-state market policy module and store view-models locked by tests across every store.',
      },
      {
        title: 'SEO at the edge',
        body: 'A Cloudflare Worker injects JSON-LD into third-party e-commerce pages, lets crawlers through the age gate, and serves redirect rules for moved and closed stores.',
      },
      {
        title: 'Core Web Vitals pipeline',
        body: 'A daily job joins Cloudflare RUM, Search Console and CrUX and files a Linear ticket for every regression.',
      },
    ],
    diffs: [
      { label: 'Google search clicks (28 days)', before: '283,675', after: '324,136' },
      { label: 'store-locator traffic', after: '+72%' },
      { label: 'stores in 7 states', after: '100' },
    ],
  },
];

export type System = { name: string; where: string; body: string; states: string[]; trip?: number };

export const systems: System[] = [
  {
    name: 'Circuit breaker',
    where: 'SDRCloud sending',
    body: 'Stops sending when the email provider fails, probes with one request, then resumes.',
    states: ['closed', 'open', 'half-open', 'closed'],
    trip: 1,
  },
  {
    name: 'Escrow ledger',
    where: 'SDRCloud credits',
    body: 'Credits are held while an AI job runs, then settled or released. Every movement is an append-only row.',
    states: ['hold', 'running', 'settle', 'ledger'],
  },
  {
    name: 'Forward-only state machine',
    where: 'SDRCloud leads',
    body: 'One owner for every write. A late event can never move a won deal back down the funnel.',
    states: ['new', 'engaged', 'meeting', 'won'],
  },
  {
    name: 'Two-phase migrations',
    where: 'VOCE schema',
    body: 'Every field removal is recorded in a ledger, and CI fails when the second phase is skipped or overdue.',
    states: ['add', 'backfill', 'switch', 'remove'],
  },
];

export const projects = [
  {
    name: 'HelpHub',
    blurb: 'RAG support chatbot. FAISS vector search over FAQ data from any enterprise API, with the sources behind each answer shown in the chat.',
    stack: ['Python', 'Flask', 'React', 'Gemini', 'FAISS'],
    year: '2025',
    href: 'https://github.com/MedTaherBs/HelpHub',
    image: '/helphub_thumbnail.png',
  },
  {
    name: 'IoT RAG',
    blurb: 'Gemini with retrieval that turns questions into real-world actions: switching lights or changing room temperature.',
    stack: ['TypeScript', 'Gemini', 'RAG', 'IoT'],
    year: '2026',
    href: 'https://github.com/MedTaherBs/IOT-RAG-LLMS',
  },
  {
    name: 'Triple Agents',
    blurb: 'Learning agentic design patterns by building them, and trying out new system designs for multi-agent flows.',
    stack: ['TypeScript', 'LLM agents'],
    year: '2026',
    href: 'https://github.com/MedTaherBs/triple-agents-flow',
  },
  {
    name: 'Task recommendation',
    blurb: 'Digixi internship. NLP pipeline that splits projects into tasks, scores complexity with ML models and suggests who should take each one.',
    stack: ['Python', 'NLP', 'scikit-learn'],
    year: '2025',
    image: '/DIGIXI_thumbnail.png',
  },
  {
    name: 'Network traffic analytics',
    blurb: 'Tunisie Telecom internship. A dashboard for service quality with live charts and filtering over large datasets.',
    stack: ['Node.js', 'React'],
    year: '2024',
    href: 'https://github.com/MedTaherBs/traffic-insights',
    image: '/DataTraffic_thumbnail.png',
  },
];

export const skills: Record<string, string[]> = {
  languages: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C#', 'Kotlin', 'PHP'],
  web: ['React', 'Next.js (App Router, PPR, RSC)', 'Node.js', 'Convex', 'Tailwind', 'GraphQL', 'FastAPI', 'Spring Boot'],
  ai: ['AI agents', 'Multi-agent systems', 'Vertex AI (Gemini)', 'AI SDK', 'RAG', 'Embeddings', 'Human-in-the-loop'],
  architecture: ['Event-driven', 'State machines', 'Circuit breaker', 'Bulkhead', 'Idempotency', 'Ledgers', 'RBAC', 'ADRs'],
  cloud: ['GCP', 'Azure', 'Cloudflare Workers', 'Docker', 'GitHub Actions', 'Vitest', 'Playwright'],
  tooling: ['Claude Code (hooks, sub-agents, skills)', 'Cursor', 'MCP', 'Linear', 'PostHog'],
};

export const awards = [
  'TCPC finalist: 15th (2025), 19th (2026)',
  '2nd place, Solve IT 2.0, IEEE CS (2025)',
  '2nd place, Code Break Contest (2024)',
  'SCRUM Fundamentals Certified',
];

export const education = [
  { what: 'Engineering degree, software engineering', where: 'ISIMS, Sfax', when: '2023 – 2026' },
  { what: 'Preparatory cycle, maths · physics · CS', where: 'Sfax', when: '2021 – 2023' },
];

export const workspaces = [
  { key: '1', id: 'home', label: 'home' },
  { key: '2', id: 'work', label: 'work' },
  { key: '3', id: 'systems', label: 'systems' },
  { key: '4', id: 'projects', label: 'projects' },
  { key: '5', id: 'contact', label: 'contact' },
];
