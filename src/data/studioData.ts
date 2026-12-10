import type {
  CaseStudy,
  ComparisonRow,
  FaqItem,
  FeatureTabItem,
  NavLink,
  OrbitalStage,
  PricingTier,
  ServiceModule,
  ServicePillar,
  ValueCardItem,
  WeeklyCadenceItem,
  WorkflowDiagram,
  WorkflowStep,
} from '../types';

export const STUDIO_CONTACT = {
  email: 'letsbuild@editolabs.co.in',
  instagramUrl: 'https://www.instagram.com/editolabs.co.in',
  instagramHandle: '@editolabs.co.in',
  location: 'Maharashtra, India',
  responseWindow: 'Replies within 24 hours',
  availability: 'Booking new builds for this month',
};

export const HEADER_NAV_LINKS: NavLink[] = [
  { label: 'Services', path: '/services' },
  { label: 'Workflow', path: '/workflow' },
  { label: 'Work', path: '/work' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
];

export const ORBITAL_STAGES: OrbitalStage[] = [
  {
    id: 'scopes',
    verb: 'Scopes.',
    stageCode: 'STAGE 01 · SCOPES',
    timeline: 'Day 1–2',
    title: 'Architecture & Flow Brief',
    milestones: [
      { label: 'Technical Spec', status: 'Signed Off' },
      { label: 'UI Design System', status: 'Approved' },
      { label: 'Sprint Schedule', status: 'Locked' },
    ],
  },
  {
    id: 'designs',
    verb: 'Designs.',
    stageCode: 'STAGE 02 · DESIGNS',
    timeline: 'Day 2–4',
    title: 'Design System & Prototypes',
    milestones: [
      { label: 'Component Tokens', status: 'Locked' },
      { label: 'Interactive Flows', status: 'In Review' },
      { label: 'Build Kickoff', status: 'Scheduled' },
    ],
  },
  {
    id: 'builds',
    verb: 'Builds.',
    stageCode: 'STAGE 03 · BUILDS',
    timeline: 'Rapid Sprints',
    title: 'Weekly Production Sprints',
    milestones: [
      { label: 'API & Schema', status: 'Merged' },
      { label: 'Staging Preview', status: 'Live' },
      { label: 'AI Guardrails', status: 'Active' },
    ],
  },
  {
    id: 'tests',
    verb: 'Tests.',
    stageCode: 'STAGE 04 · TESTS',
    timeline: 'Pre-Launch QA',
    title: 'QA & Security Verification',
    milestones: [
      { label: 'Viewport & Flow QA', status: 'Passing' },
      { label: 'Auth & Permissions', status: 'Verified' },
      { label: 'Performance Check', status: 'Verified' },
    ],
  },
  {
    id: 'ships',
    verb: 'Ships.',
    stageCode: 'STAGE 05 · SHIPS',
    timeline: 'Launch (1 wk+)',
    title: 'Launch & Clean Handover',
    milestones: [
      { label: 'Cloud Deployment', status: 'Live' },
      { label: 'Repo & IP Transfer', status: '100% Yours' },
      { label: 'Bug Warranty', status: '30 Days Free' },
    ],
  },
];

export const VALUE_CARDS: ValueCardItem[] = [
  {
    number: '01',
    title: 'Clear scope before code.',
    description:
      'Every feature, milestone, and trade-off is agreed on upfront—no surprise invoices.',
    highlight: '40% Kickoff · 30% Beta · 30% Launch',
  },
  {
    number: '02',
    title: 'Built around your workflow.',
    description:
      'Custom UI and data models tailored to how your team and customers actually operate.',
    highlight: 'Tailored UX & database schema',
  },
  {
    number: '03',
    title: 'Weekly working previews.',
    description:
      'You test live staging URLs every week instead of waiting months for a final reveal.',
    highlight: 'Live staging links every sprint',
  },
  {
    number: '04',
    title: 'Full ownership & warranty.',
    description:
      '100% source code in your GitHub plus 30 days of free post-launch stabilization.',
    highlight: '100% GitHub IP · 30-day warranty',
  },
];

export const HOME_FEATURE_TABS: FeatureTabItem[] = [
  {
    id: 'ai-workflows',
    label: 'AI Workflows',
    eyebrow: 'PRACTICAL AUTOMATION',
    title: 'Grounded LLM & Document Pipelines',
    description:
      'Connect Gemini or Claude to your internal docs, invoices, and support queues with structured validation and human review.',
    metric: 'Schema-validated outputs',
    ctaLabel: 'Explore AI services',
    ctaPath: '/services',
  },
  {
    id: 'case-studies',
    label: 'Work & Blueprints',
    eyebrow: 'REAL WORK + ARCHITECTURE',
    title: 'VSC OS & System Blueprints',
    description:
      'See VSC OS—our real-world shop mobile app—alongside how we architect launch websites, B2B portals, and AI tools.',
    metric: '1 shipped app + 3 blueprints',
    ctaLabel: 'View work & blueprints',
    ctaPath: '/work',
  },
  {
    id: 'engagement-tiers',
    label: 'INR Pricing',
    eyebrow: 'TRANSPARENT BILLING',
    title: 'Startup-Friendly Sprints & Builds',
    description:
      'Start with a ₹15,000+ website sprint or a ₹45,000+ custom app build with 40/30/30 milestone billing and written scope.',
    metric: '30-day warranty included',
    ctaLabel: 'Compare pricing tiers',
    ctaPath: '/pricing',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    eyebrow: 'WEB PRESENCE',
    title: 'High-Performance Websites',
    description:
      'Company websites built to load fast, explain your product clearly, and convert visitors into qualified inquiries.',
    ctaLabel: 'Scope a website',
    deliverables: [
      'Custom responsive design & interactive motion',
      'Technical SEO, metadata & Core Web Vitals optimization',
      'Headless CMS so your team edits pages freely',
      'Analytics, lead capture & email/CRM webhook setup',
    ],
    timeline: 'From 1 week · Depends on complexity',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Custom Stack'],
  },
  {
    number: '02',
    eyebrow: 'PRODUCT SYSTEMS',
    title: 'Custom Web Applications',
    description:
      'Full-stack SaaS workspaces, client portals, and operations dashboards built around complex business logic.',
    ctaLabel: 'Scope a web app',
    deliverables: [
      'Typed database schema & role-based permissions',
      'Real-time dashboards, portals & booking flows',
      'Razorpay / Stripe subscriptions & milestone billing',
      'Cross-platform mobile/desktop clients via Flutter',
    ],
    timeline: '2–5 weeks · Depends on complexity',
    stack: ['React', 'Node.js', 'Flutter', 'Supabase', 'PostgreSQL', 'Custom Stack'],
  },
  {
    number: '03',
    eyebrow: 'INTELLIGENT AUTOMATION',
    title: 'Custom Software & AI',
    description:
      'Internal workflow tooling, API integrations, and AI copilots that eliminate repetitive manual operations.',
    ctaLabel: 'Scope an AI workflow',
    deliverables: [
      'Grounded Gemini & Claude agents with structured outputs',
      'Document parsing, triage & approval pipelines',
      'Two-way REST & webhook sync with ERP/CRM tools',
      'Audit logs, fallback rules & cost monitoring',
    ],
    timeline: 'Scoped per workflow',
    stack: ['Gemini', 'Claude', 'OpenAI', 'Python', 'Supabase', 'Flutter', 'Custom Stack'],
  },
];

export const SERVICE_MODULES: ServiceModule[] = [
  {
    id: 'rbac',
    label: 'Multi-Tenant RBAC',
    title: 'Organization & Role-Based Access Control',
    summary:
      'Row-level security policies and workspace invitations so enterprise clients, internal ops, and admins only see what they should.',
    includes:
      'Includes: Supabase RLS policies, SSO/magic-link auth, audit trail logs, and team seat management.',
  },
  {
    id: 'rag',
    label: 'Cited Knowledge RAG',
    title: 'Grounded Document Search & Extraction',
    summary:
      'Index PDFs, SOPs, and ledger sheets with vector retrieval so AI responses cite exact source lines instead of hallucinating.',
    includes:
      'Includes: pgvector embeddings, chunking pipeline, Gemini/Claude structured JSON parsing, and citation links.',
  },
  {
    id: 'billing',
    label: 'Usage & Subscription Billing',
    title: 'Razorpay & Stripe Checkout Architecture',
    summary:
      'Automated digital invoicing, metered seats, webhook verification, and self-serve upgrade/downgrade flows.',
    includes:
      'Includes: Signed webhook handlers, plan entitlement checks, trial logic, and billing history UI.',
  },
  {
    id: 'observability',
    label: 'Observability & Edge Deploys',
    title: 'Telemetry, Alerts & Zero-Downtime Deploys',
    summary:
      'Automated CI typechecks, error tracking, and edge caching so production releases stay fast and predictable.',
    includes:
      'Includes: GitHub Actions CI, error alerts, uptime checks, and staging preview URLs.',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Scope',
    timeline: 'Day 1–2',
    summary:
      'We map your operational bottlenecks, user flows, and integrations into a concrete milestone plan before writing production code.',
    deliverable: 'Signed architecture brief & fixed milestone schedule',
  },
  {
    number: '02',
    title: 'Design',
    timeline: 'Day 2–3',
    summary:
      'Interactive layouts, component tokens, and edge-case states reviewed together so UI clarity is locked early.',
    deliverable: 'Design tokens & clickable component previews',
  },
  {
    number: '03',
    title: 'Build',
    timeline: 'Rapid Sprints',
    summary:
      'Iterative full-stack engineering in weekly sprints across frontend, Supabase/Postgres schema, and AI workflows.',
    deliverable: 'Weekly live staging links & merged PRs in your repo',
  },
  {
    number: '04',
    title: 'Verify',
    timeline: 'Pre-Launch QA',
    summary:
      'End-to-end QA across viewports, permission boundaries, API error handling, and performance budgets.',
    deliverable: 'Passing QA checklist & security/load review',
  },
  {
    number: '05',
    title: 'Launch & Handover',
    timeline: 'Go Live',
    summary:
      'Production deployment on your cloud accounts with documentation, repo ownership, and 30 days of free post-launch support.',
    deliverable: 'Production release, runbook & 100% IP transfer',
  },
];

export const WEEKLY_CADENCE: WeeklyCadenceItem[] = [
  {
    day: 'MONDAY',
    badge: 'ALIGN',
    title: 'Sprint Plan & Priorities',
    description:
      'We confirm the week’s tickets, resolve blockers over Slack/WhatsApp, and lock Friday’s demo targets.',
  },
  {
    day: 'WEDNESDAY',
    badge: 'PREVIEW',
    title: 'Staging Link & Async Walkthrough',
    description:
      'Mid-week staging build with a short walkthrough video so you can click through real progress early.',
  },
  {
    day: 'FRIDAY',
    badge: 'MERGE',
    title: 'Verified Build & Changelog',
    description:
      'Tested PRs merged to main, concise release notes shared, and next week’s milestone queued.',
  },
];

export const WORKFLOW_DIAGRAMS: WorkflowDiagram[] = [
  {
    id: 'cicd',
    label: 'CI/CD Pipeline',
    steps: [
      '01 · Feature PR',
      '02 · Typecheck & Tests',
      '03 · Preview URL',
      '04 · Edge Production',
    ],
    note: 'Every pull request runs strict TypeScript checks and spins up an isolated preview link before merging to production.',
  },
  {
    id: 'ai-loop',
    label: 'AI Agent Loop',
    steps: [
      '01 · Document Ingest',
      '02 · Vector Retrieval',
      '03 · Typed LLM Schema',
      '04 · Human Approval',
    ],
    note: 'Gemini and Claude outputs are constrained to strict JSON schemas with source citations and human-in-the-loop review.',
  },
  {
    id: 'erp-sync',
    label: 'ERP & Ledger Sync',
    steps: [
      '01 · Webhook Trigger',
      '02 · Idempotent Queue',
      '03 · Postgres Ledger',
      '04 · Audit Alert',
    ],
    note: 'Financial and inventory events run through idempotent queues so retries never create duplicate records.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'vsc-os',
    category: 'Mobile Apps',
    kind: 'shipped',
    tag: 'SHIPPED BUILD · MOBILE APP',
    title: 'VSC OS — Shop Operations Mobile App',
    summary:
      'Custom mobile application built for a local retail business to handle day-to-day store workflows from a phone.',
    metricPrimary: 'Real-world retail use',
    architecture: 'Mobile App',
    metricLatency: 'Shipped build',
    clientContext:
      'Built for an active retail store in Maharashtra before launching EditoLabs—solving real everyday shop-floor workflows rather than working off generic templates.',
    highlights: [
      'Designed around actual daily store operations and mobile usability',
      'Clean, fast interface built to be operated easily on the counter',
      'End-to-end delivery from requirement scoping to live store use',
    ],
    delivery: 'Shipped · Built for a local retail business',
  },
  {
    id: 'launch-site',
    category: 'Websites',
    kind: 'blueprint',
    tag: 'SAMPLE BLUEPRINT · WEBSITE',
    title: 'High-Speed Company & Launch Website',
    summary:
      'Sample architecture for company websites combining crisp product storytelling, CMS editing, and fast page loads.',
    metricPrimary: 'SEO & CMS Ready',
    architecture: 'React + Tailwind + CMS',
    metricLatency: '1–2 wk scope',
    clientContext:
      'Built for early startups and businesses preparing for launch that need a fast, clean site their team can edit without filing dev tickets.',
    highlights: [
      'Responsive 60fps interactions tested across desktop and mobile',
      'Structured CMS collections for updates, docs, and landing pages',
      'Direct email / CRM lead capture with spam protection',
    ],
    delivery: 'Sample blueprint · From 1 week (depends on scope)',
  },
  {
    id: 'b2b-portal',
    category: 'Web Apps',
    kind: 'blueprint',
    tag: 'SAMPLE BLUEPRINT · WEB APP',
    title: 'Client & Operations Portal Blueprint',
    summary:
      'Sample workspace architecture unifying client onboarding, role-based approvals, order tracking, and audit logs.',
    metricPrimary: 'Role-isolated RLS',
    architecture: 'React + Supabase',
    metricLatency: '3–5 wk scope',
    clientContext:
      'Designed for growing B2B and service teams moving off scattered spreadsheets and email threads into one organized web portal.',
    highlights: [
      'Supabase Row-Level Security isolating every client workspace',
      'Multi-step approval workflows with real-time status updates',
      'Exportable activity logs and automated email notifications',
    ],
    delivery: 'Sample blueprint · Typical build: 3–5 weeks',
  },
  {
    id: 'ai-triage',
    category: 'AI Systems',
    kind: 'blueprint',
    tag: 'SAMPLE BLUEPRINT · AI WORKFLOW',
    title: 'Document Parsing & Triage AI Blueprint',
    summary:
      'Sample workflow connecting Gemini or Claude to PDFs, invoices, and customer messages with human approval.',
    metricPrimary: 'Schema-validated',
    architecture: 'Gemini / Claude + DB',
    metricLatency: '2–4 wk scope',
    clientContext:
      'Designed for teams spending hours manually copying data from PDFs, forms, or support messages into spreadsheets and tools.',
    highlights: [
      'Structured JSON extraction with human review before saving',
      'Source-grounded responses tied strictly to your documents',
      'Clean webhook/API integration into your existing workflow',
    ],
    delivery: 'Sample blueprint · Typical build: 2–4 weeks',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'sprint',
    name: 'Website & Launch Sprint',
    cadence: '1–2 WEEKS',
    priceInr: '₹15,000+',
    billingNote: 'Fixed scope · INR',
    description:
      'Ideal for clean company websites, product landing pages, or early-stage launch sites.',
    features: [
      'Responsive UI & custom frontend engineering',
      'Contact forms, analytics & SEO setup',
      'Weekly preview links & launch QA',
      '100% source code & 30-day bug warranty',
    ],
    ctaLabel: 'Scope a website',
    prefillType: 'Website',
  },
  {
    id: 'custom',
    name: 'Custom App / MVP Build',
    cadence: '2–5 WEEKS',
    priceInr: '₹45,000+',
    billingNote: 'Milestone-based · INR',
    description:
      'End-to-end engineering for web apps, shop/operations portals, Flutter mobile apps, and AI tools.',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Full-stack architecture & Supabase/Postgres DB',
      'Auth, role permissions, payments & AI flows',
      'Weekly staging builds & QA checks',
      '30-day post-launch warranty & clean handover',
    ],
    ctaLabel: 'Start a project',
    prefillType: 'Web App',
  },
  {
    id: 'retainer',
    name: 'Monthly Studio Support',
    cadence: 'MONTHLY RETAINER',
    priceInr: '₹30,000/mo',
    billingNote: 'Monthly · INR',
    description:
      'Ongoing feature additions, AI integrations, and technical upkeep without full-time hiring overhead.',
    features: [
      'Dedicated weekly engineering hours',
      'Async updates & weekly progress syncs',
      'Priority bug fixes, updates & infra care',
      'Pause or cancel anytime between months',
    ],
    ctaLabel: 'Book monthly support',
    prefillType: 'AI Software',
  },
];

export const PRICING_COMPARISON: ComparisonRow[] = [
  {
    feature: 'Design System & UI',
    sprint: 'Included',
    custom: 'Full System + Flows',
    retainer: 'Continuous Evolution',
  },
  {
    feature: 'Backend & Database',
    sprint: 'Lightweight / CMS',
    custom: 'Full Schema + Auth',
    retainer: 'Full Stack + Scaling',
  },
  {
    feature: 'AI & LLM Workflows',
    sprint: 'Optional Add-on',
    custom: 'Included (Scoped)',
    retainer: 'Continuous Sprints',
  },
  {
    feature: 'Post-Launch Warranty',
    sprint: '30 Days Free Fixes',
    custom: '30 Days Free Fixes',
    retainer: 'Ongoing Support',
  },
  {
    feature: 'Source Code & IP',
    sprint: '100% Client Owned',
    custom: '100% Client Owned',
    retainer: '100% Client Owned',
  },
];

export const STUDIO_PRINCIPLES = [
  {
    title: 'Clarity before code',
    description:
      'We align on real user workflows, data models, and scope boundaries upfront so sprints never drift into guesswork.',
  },
  {
    title: 'Direct builder communication',
    description:
      'No account-manager middlemen. You talk directly with the engineers designing your database, UI, and deployments.',
  },
  {
    title: 'Full ownership & 30-day warranty',
    description:
      'Clean TypeScript, React, Flutter, and Supabase code committed directly to your GitHub—plus 30 days of free post-launch bug support.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How does EditoLabs scope and bill a custom project?',
    answer:
      'We start with a 20-minute discovery call to map your goals and integrations. Within 48 hours you receive a fixed INR estimate and milestone plan. Projects are typically billed 40% at kickoff, 30% at staging beta, and 30% on final handover under a clear written scope.',
  },
  {
    question: 'What types of websites and software do you build?',
    answer:
      'We build fast company marketing sites, full-stack SaaS web apps, client portals, internal operations dashboards, Flutter mobile/desktop apps, and Gemini or Claude AI automation workflows.',
  },
  {
    question: 'How long does a typical build take?',
    answer:
      'Completion time depends on project complexity—focused websites and simpler builds can be ready within 1 week (typically 1–2 weeks), while custom web apps, portals, and AI workflows usually take 2–5 weeks with frequent preview builds.',
  },
  {
    question: 'Do we own the source code and accounts?',
    answer:
      'Yes—100%. All code is committed directly into your GitHub organization and deployed on your own Supabase, Vercel, or cloud accounts from day one.',
  },
  {
    question: 'Can you integrate AI into our existing product?',
    answer:
      'Yes. We plug Gemini or Claude workflows (document parsing, grounded RAG search, triage, and automated drafting) cleanly into your current APIs and databases with strict schema validation.',
  },
  {
    question: 'What support is included after launch?',
    answer:
      'Every sprint and custom build includes 30 days of free post-launch bug fixes and stabilization support. Teams that want ongoing feature velocity can continue on a flexible monthly studio retainer.',
  },
];
