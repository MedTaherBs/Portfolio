import type { ComponentType } from 'react';
import {
  SiTypescript, SiJavascript, SiPython, SiPostgresql, SiOpenjdk, SiDotnet, SiKotlin, SiPhp,
  SiReact, SiNextdotjs, SiTailwindcss, SiAngular, SiNodedotjs, SiGraphql, SiFastapi, SiFlask, SiSpringboot, SiMysql,
  SiGooglegemini, SiGooglecloud, SiAnthropic, SiMicrosoftazure, SiCloudflareworkers, SiDocker, SiGithubactions,
  SiVitest, SiPlaywright, SiStripe, SiPosthog, SiLinear, SiHubspot, SiContentful,
} from 'react-icons/si';
import {
  Bot, Database, BookOpenText, Waypoints, MousePointer2, Plug, Users, Zap, ScrollText, GitBranch, FileCheck2,
  Gauge, Search, ShieldCheck, Layers, Receipt, Bell, Workflow, Activity,
} from 'lucide-react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Icon = ComponentType<any>;

export const profile = {
  name: 'Mohamed Taher Ben Slama',
  email: 'medtaherbenslama007@gmail.com',
  github: 'https://github.com/MedTaherBs',
  linkedin: 'https://www.linkedin.com/in/med-taher-ben-slama-b42b1828b/',
  cv: '/Mohamed-Taher-Ben-Slama-CV.pdf',
};

export type Metric = { value: number; decimals?: number; prefix?: string; suffix?: string; from?: string; label: string };
export type Highlight = { icon: Icon; title: string; body: string };

export type Product = {
  id: string;
  name: string;
  url: string;
  domain: string;
  shot: string;
  tint: string;
  kind: string;
  role: string;
  dates: string;
  stack: string[];
  highlights: Highlight[];
  metrics: Metric[];
};

export const products: Product[] = [
  {
    id: 'sdrcloud',
    name: 'SDRCloud',
    url: 'https://sdrcloud.ai',
    domain: 'sdrcloud.ai',
    shot: '/shots/sdrcloud.webp',
    tint: '#1d7fd6',
    kind: 'AI sales agents that find, email and follow up with leads. In production and generating revenue.',
    role: 'Founding engineer',
    dates: 'Feb 2026 – now',
    stack: ['TypeScript', 'Next.js', 'Convex', 'Vertex AI', 'Stripe'],
    highlights: [
      { icon: Bot, title: 'Multi-agent campaign engine', body: 'Leased lead claims, per-campaign budgets, a circuit breaker, and no lead ever emailed twice.' },
      { icon: Receipt, title: 'Credits & billing', body: 'Escrow holds for AI jobs, an append-only ledger, Stripe refunds and disputes.' },
      { icon: Workflow, title: 'Lead state machine', body: 'One owner for every write, so a won deal can never slip backwards.' },
      { icon: Bell, title: 'Notifications & HITL', body: 'A notification registry and human review of AI-written drafts.' },
    ],
    metrics: [
      { value: 720, suffix: '+', label: 'commits' },
      { value: 92, label: 'write sites audited' },
      { value: 100, suffix: '+', label: 'test files' },
      { value: 4, label: 'ADRs written' },
    ],
  },
  {
    id: 'voce',
    name: 'VOCE',
    url: 'https://voce.com',
    domain: 'voce.com',
    shot: '/shots/voce.webp',
    tint: '#2453d4',
    kind: 'A publishing platform where experts write with AI help, and brands and agencies manage and syndicate their articles.',
    role: 'Software engineer',
    dates: 'Sep 2026 – now',
    stack: ['Next.js 16', 'Convex', 'Stripe', 'Playwright'],
    highlights: [
      { icon: Gauge, title: 'Performance', body: 'Fixed 44 pages served empty and cut 63 KB of JavaScript from every page.' },
      { icon: Search, title: 'Technical SEO', body: 'Server-rendered pages, clean indexing and sitemaps, checked after every deploy.' },
      { icon: ShieldCheck, title: 'Permissions & money', body: 'One test checks every brand and agency function; every money movement is journaled.' },
    ],
    metrics: [
      { value: 1.7, decimals: 1, suffix: 's', from: 'from 4.1s', label: 'first paint' },
      { value: 2.1, decimals: 1, suffix: 's', from: 'from 4.5s', label: 'LCP on /pricing' },
      { value: 0, from: 'from 44', label: 'pages served empty' },
      { value: 2.9, decimals: 1, suffix: '×', label: 'Google clicks per day' },
    ],
  },
  {
    id: 'ayr',
    name: 'AYR Dispensaries',
    url: 'https://ayrdispensaries.com',
    domain: 'ayrdispensaries.com',
    shot: '/shots/ayr.webp',
    tint: '#2a5bb8',
    kind: 'The full rebrand of AYR’s dispensary website, in every state they operate in. I lead the engineering and the SEO.',
    role: 'Lead engineer',
    dates: 'Jul 2026 – now',
    stack: ['Next.js 16', 'Contentful', 'Cloudflare Workers', 'Azure'],
    highlights: [
      { icon: Layers, title: 'Multi-state site', body: 'One module knows each state’s rules; every store page is checked by tests.' },
      { icon: Zap, title: 'SEO at the edge', body: 'A Cloudflare Worker adds search data and handles redirects for moved stores.' },
      { icon: Activity, title: 'Speed monitoring', body: 'A daily job reads real-user data and opens a ticket for each regression.' },
    ],
    metrics: [
      { value: 14, prefix: '+', suffix: '%', label: 'Google search clicks' },
      { value: 72, prefix: '+', suffix: '%', label: 'store-locator traffic' },
      { value: 100, label: 'stores' },
      { value: 7, label: 'states' },
    ],
  },
];

export const practices: Highlight[] = [
  { icon: Zap, title: 'Fail in one place', body: 'Circuit breakers and bulkheads, so one bad provider or campaign never stops the others.' },
  { icon: ScrollText, title: 'Ledgers, not balances', body: 'Money and credits move as append-only rows that can be audited and reconciled.' },
  { icon: GitBranch, title: 'One owner per state', body: 'State machines with a single writer, enforced by lint rules and tests.' },
  { icon: FileCheck2, title: 'Decide, pin, change', body: 'An ADR before a big change, characterization tests before a refactor, CI gates after.' },
];

export type Skill = { name: string; icon: Icon; color: string };
export type SkillGroup = { title: string; blurb: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    blurb: 'TypeScript every day, Python for AI work.',
    items: [
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#E8C81A' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'SQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'Java', icon: SiOpenjdk, color: '#5B6770' },
      { name: 'C#', icon: SiDotnet, color: '#512BD4' },
      { name: 'Kotlin', icon: SiKotlin, color: '#7F52FF' },
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
    ],
  },
  {
    title: 'Frontend',
    blurb: 'Fast, server-rendered, accessible.',
    items: [
      { name: 'React', icon: SiReact, color: '#149ECA' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
    ],
  },
  {
    title: 'Backend & data',
    blurb: 'Real-time backends, APIs and databases.',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Convex', icon: Database, color: '#EE342F' },
      { name: 'GraphQL', icon: SiGraphql, color: '#E10098' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'Flask', icon: SiFlask, color: '#1b1d21' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    title: 'AI',
    blurb: 'Agents that run in production, not demos.',
    items: [
      { name: 'Gemini', icon: SiGooglegemini, color: '#4E7CF6' },
      { name: 'Vertex AI', icon: SiGooglecloud, color: '#4285F4' },
      { name: 'AI agents', icon: Bot, color: '#e4570f' },
      { name: 'RAG', icon: BookOpenText, color: '#0f9a8b' },
      { name: 'Embeddings', icon: Waypoints, color: '#7c3aed' },
      { name: 'Human-in-the-loop', icon: Users, color: '#2453d4' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    blurb: 'Edge, containers and CI that blocks bad merges.',
    items: [
      { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4' },
      { name: 'Azure', icon: SiMicrosoftazure, color: '#0078D4' },
      { name: 'Cloudflare Workers', icon: SiCloudflareworkers, color: '#F38020' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
    ],
  },
  {
    title: 'Testing & product',
    blurb: 'Tests, payments, analytics and CMS.',
    items: [
      { name: 'Vitest', icon: SiVitest, color: '#6E9F18' },
      { name: 'Playwright', icon: SiPlaywright, color: '#2EAD33' },
      { name: 'Stripe', icon: SiStripe, color: '#635BFF' },
      { name: 'PostHog', icon: SiPosthog, color: '#F54E00' },
      { name: 'HubSpot', icon: SiHubspot, color: '#FF7A59' },
      { name: 'Contentful', icon: SiContentful, color: '#2478CC' },
    ],
  },
  {
    title: 'How I work',
    blurb: 'An agentic setup I built for myself.',
    items: [
      { name: 'Claude Code', icon: SiAnthropic, color: '#D97757' },
      { name: 'Cursor', icon: MousePointer2, color: '#1b1d21' },
      { name: 'MCP', icon: Plug, color: '#1b1d21' },
      { name: 'Linear', icon: SiLinear, color: '#5E6AD2' },
    ],
  },
];

/** Logos for the strip under the hero. */
export const marquee: Skill[] = [
  ...skillGroups[0].items.slice(0, 3),
  ...skillGroups[1].items.slice(0, 3),
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'Convex', icon: Database, color: '#EE342F' },
  { name: 'Gemini', icon: SiGooglegemini, color: '#4E7CF6' },
  { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4' },
  { name: 'Cloudflare', icon: SiCloudflareworkers, color: '#F38020' },
  { name: 'Stripe', icon: SiStripe, color: '#635BFF' },
  { name: 'Playwright', icon: SiPlaywright, color: '#2EAD33' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Claude Code', icon: SiAnthropic, color: '#D97757' },
];

export type Project = { name: string; blurb: string; stack: string[]; year: string; href?: string; image?: string; cover?: string };

export const projects: Project[] = [
  { name: 'HelpHub', blurb: 'A support chatbot that answers from a company’s own FAQ data and shows its sources.', stack: ['Python', 'Flask', 'React', 'FAISS'], year: '2025', href: 'https://github.com/MedTaherBs/HelpHub', image: '/helphub_thumbnail.png' },
  { name: 'Task recommendation', blurb: 'Digixi internship. Splits projects into tasks, scores difficulty, suggests who takes each.', stack: ['Python', 'NLP', 'ML'], year: '2025', image: '/DIGIXI_thumbnail.png' },
  { name: 'Network traffic analytics', blurb: 'Tunisie Telecom internship. Service-quality dashboard over large datasets.', stack: ['Node.js', 'React'], year: '2024', href: 'https://github.com/MedTaherBs/traffic-insights', image: '/DataTraffic_thumbnail.png' },
  { name: 'IoT RAG', blurb: 'Ask in plain language and it acts on the room: lights off, temperature down.', stack: ['TypeScript', 'Gemini', 'RAG'], year: '2026', href: 'https://github.com/MedTaherBs/IOT-RAG-LLMS', cover: '> turn the office lights off\n✓ office.lights = off\n> make it 21°\n✓ office.temp = 21' },
  { name: 'Triple Agents', blurb: 'Building agentic design patterns to learn them, and testing multi-agent designs.', stack: ['TypeScript', 'LLM agents'], year: '2026', href: 'https://github.com/MedTaherBs/triple-agents-flow', cover: 'planner  → task #12\nworker   → draft ready\nreviewer → 2 changes\nworker   → done ✓' },
  { name: 'Foody', blurb: 'Restaurant management: menus, orders and customers.', stack: ['Spring Boot', 'Angular', 'MySQL'], year: '2025', href: 'https://github.com/MedTaherBs/FoodyApp', image: '/foody_thumbnail.png' },
  { name: 'SmartCare', blurb: 'Healthcare web app with bookings, patient records and AI health advice.', stack: ['PHP', 'JavaScript', 'MySQL'], year: '2024', image: '/smartCare_thumbnail.png' },
];

export const education = [
  { what: 'Engineering degree, software engineering', where: 'ISIMS, Sfax', when: '2023 – 2026' },
  { what: 'Preparatory cycle, maths · physics · CS', where: 'Sfax', when: '2021 – 2023' },
];

export const awards = [
  { what: 'TCPC finalist', detail: '15th place', when: '2025' },
  { what: 'TCPC finalist', detail: '19th place', when: '2026' },
  { what: 'Solve IT 2.0, IEEE CS', detail: '2nd place', when: '2025' },
  { what: 'Code Break Contest', detail: '2nd place', when: '2024' },
];

