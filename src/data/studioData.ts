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
    timeline: 'Week 1–2',
    title: 'Architecture & Flow Brief',
    milestones: [
      { label: 'Technical Spec', status: 'Verified' },
      { label: 'UI Design System', status: 'Approved' },
      { label: 'Production Deploy', status: 'In Queue' },
    ],
  },
  {
    id: 'designs',
    verb: 'Designs.',
    stageCode: 'STAGE 02 · DESIGNS',
    timeline: 'Week 2–3',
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
    timeline: 'Week 3–6',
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
    timeline: 'Week 6–7',
    title: 'Automated QA & Verification',
    milestones: [
      { label: 'E2E Test Suite', status: 'Passing' },
      { label: 'Security Audit', status: 'Verified' },
      { label: 'Load Benchmark', status: 'Running' },
    ],
  },
  {
    id: 'ships',
    verb: 'Ships.',
    stageCode: 'STAGE 05 · SHIPS',
    timeline: 'Launch Week',
    title: 'Launch & Clean Handover',
    milestones: [
      { label: 'Edge Production', status: 'Deployed' },
      { label: 'Repo & IP Transfer', status: 'Complete' },
      { label: 'Uptime Telemetry', status: '99.98% SLA' },
    ],
  },
];

export const VALUE_CARDS: ValueCardItem[] = [
  {
    title: 'Every decision has a reason.',
    description: 'Clear architecture, trade-offs, and scope.',
    hasDiagram: true,
  },
  {
    title: 'Tailored to your workflow.',
    description: 'Built around how your team actually operates.',
  },
  {
    title: 'Every milestone, visible.',
    description: 'Weekly working builds with transparent progress.',
  },
  {
    title: 'Built to scale cleanly.',
    description: 'Maintainable codebases ready for growth.',
  },
];

export const HOME_FEATURE_TABS: FeatureTabItem[] = [
  {
    id: 'ai-workflows',
    label: 'AI Workflows',
    eyebrow: 'INTELLIGENT SYSTEMS',
    title: 'Grounded LLM & Document Pipelines',
    description:
      'Connect Gemini or Claude to your internal docs, invoices, and support queues with typed validation and zero guesswork.',
    metric: '99.2% extraction precision',
    ctaLabel: 'Explore AI services',
    ctaPath: '/services',
  },
  {
    id: 'case-studies',
    label: 'Case Studies',
    eyebrow: 'SHIPPED SYSTEMS',
    title: 'Selected Client Architecture',
    description:
      'Inspect real web apps, launch websites, and automated back-office workflows engineered from brief to production.',
    metric: '4 production case studies',
    ctaLabel: 'View selected work',
    ctaPath: '/work',
  },
  {
    id: 'engagement-tiers',
    label: 'Engagement Tiers',
    eyebrow: 'INR PRICING MODELS',
    title: 'Fixed Sprints & Studio Retainers',
    description:
      'Start with a ₹75,000+ focused sprint or a ₹2,50,000+ custom product build with weekly staging links and clear milestones.',
    metric: '100% client code ownership',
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
      'Analytics, lead capture & CRM webhook setup',
    ],
    timeline: '2–4 weeks typical launch',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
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
      'Razorpay / Stripe subscriptions & invoice billing',
      'Cross-platform mobile/desktop clients via Flutter',
    ],
    timeline: '4–10 weeks typical build',
    stack: ['React', 'Flutter', 'Supabase', 'PostgreSQL'],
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
    stack: ['Gemini', 'Claude', 'Supabase', 'Flutter'],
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
      'Automated GST-ready invoicing, metered seats, webhook verification, and self-serve upgrade/downgrade flows.',
    includes:
      'Includes: Signed webhook handlers, plan entitlement checks, trial logic, and billing history UI.',
  },
  {
    id: 'observability',
    label: 'Observability & Edge SLA',
    title: 'Telemetry, Alerts & Zero-Downtime Deploys',
    summary:
      'Automated CI typechecks, error tracking, and edge caching so production releases stay fast and predictable.',
    includes:
      'Includes: GitHub Actions CI, Sentry error alerts, uptime checks, and staging preview URLs.',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Scope',
    timeline: 'Week 1–2',
    summary:
      'We map your operational bottlenecks, user flows, and integrations into a concrete milestone plan before writing production code.',
    deliverable: 'Signed architecture brief & fixed milestone schedule',
  },
  {
    number: '02',
    title: 'Design',
    timeline: 'Week 2–3',
    summary:
      'Interactive layouts, component tokens, and edge-case states reviewed together so UI clarity is locked early.',
    deliverable: 'Design tokens & clickable component previews',
  },
  {
    number: '03',
    title: 'Build',
    timeline: 'Week 3–6',
    summary:
      'Iterative full-stack engineering in weekly sprints across frontend, Supabase/Postgres schema, and AI workflows.',
    deliverable: 'Weekly live staging links & merged PRs in your repo',
  },
  {
    number: '04',
    title: 'Verify',
    timeline: 'Week 6–7',
    summary:
      'End-to-end QA across viewports, permission boundaries, API error handling, and performance budgets.',
    deliverable: 'Passing QA checklist & security/load review',
  },
  {
    number: '05',
    title: 'Launch & Handover',
    timeline: 'Launch Week',
    summary:
      'Production deployment on your cloud accounts with full documentation, repo ownership, and post-launch support.',
    deliverable: 'Production release, runbook & 100% IP transfer',
  },
];

export const WEEKLY_CADENCE: WeeklyCadenceItem[] = [
  {
    day: 'MONDAY',
    badge: 'ALIGN',
    title: 'Sprint Plan & Priorities',
    description:
      'We confirm the week’s tickets, resolve blockers asynchronously, and lock Friday’s demo targets.',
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
    note: 'Gemini and Claude outputs are constrained to strict JSON schemas with source citations and confidence thresholds.',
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
    id: 'vektorops',
    category: 'AI Systems',
    tag: 'AI DOCUMENT PIPELINE',
    title: 'VektorOps — AI Freight Reconciliation',
    summary:
      'Automated invoice, LR, and POD matching pipeline that flags rate discrepancies before payout.',
    metricPrimary: '99.2% Accuracy',
    architecture: 'PDF → Vector → ERP',
    metricLatency: '1.4s avg',
    clientContext:
      'Regional logistics operators were reconciling hundreds of multi-page carrier PDFs against rate cards in spreadsheets every week.',
    highlights: [
      'OCR + Gemini structured extraction with line-item confidence scores',
      'Side-by-side discrepancy reviewer for finance approvals',
      'One-click export into existing accounting ledgers',
    ],
    delivery: '6 weeks · Full-stack + AI pipeline',
  },
  {
    id: 'kinetix',
    category: 'Web Apps',
    tag: 'SAAS PORTAL',
    title: 'Kinetix — B2B Treasury Workspace',
    summary:
      'Multi-tenant client workspace unifying approvals, payout schedules, and role-based audit trails.',
    metricPrimary: '3.2x Faster Onboarding',
    architecture: 'Multi-Tenant RBAC',
    metricLatency: '14k MAU',
    clientContext:
      'Growing finance teams needed a unified portal replacing scattered email approvals and manual CSV status updates.',
    highlights: [
      'Supabase Row-Level Security isolating every organization cleanly',
      'Multi-step maker-checker approval workflows with real-time updates',
      'Exportable compliance logs and instant Slack/email alerts',
    ],
    delivery: '8 weeks · React + Supabase',
  },
  {
    id: 'helios',
    category: 'Websites',
    tag: 'LAUNCH WEBSITE',
    title: 'Helios Grid — Series A Product Launch',
    summary:
      'High-speed marketing website with interactive architecture demos built for an energy-tech launch.',
    metricPrimary: '+44% Demo Signups',
    architecture: 'Edge Static + Interactive',
    metricLatency: '99 Lighthouse',
    clientContext:
      'Needed a sharp, fast product site ahead of their funding announcement that non-engineers could update in minutes.',
    highlights: [
      'Interactive product walkthrough sections at 60fps across devices',
      'Headless CMS collections for changelog, docs, and case briefs',
      'Instant CRM lead routing with zero layout shift',
    ],
    delivery: '3 weeks · React + CMS',
  },
  {
    id: 'sable',
    category: 'AI Systems',
    tag: 'AI COPILOT',
    title: 'Sable Desk — Support Triage Assistant',
    summary:
      'Cited knowledge assistant drafting accurate replies and routing complex tickets straight to engineering.',
    metricPrimary: '72% Auto-Resolved',
    architecture: 'Cited Knowledge RAG',
    metricLatency: '< 900ms',
    clientContext:
      'Support teams were buried in repetitive onboarding and API configuration tickets across email and chat.',
    highlights: [
      'Vector search across release notes, help docs, and past resolutions',
      'Strict citation guardrails preventing unverified answers',
      'One-click escalation creating pre-filled engineering briefs',
    ],
    delivery: '5 weeks · Claude + pgvector',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'sprint',
    name: 'Focused Sprint',
    cadence: '2–4 WEEKS',
    priceInr: '₹75,000+',
    billingNote: 'Fixed scope · INR (excl. GST)',
    description:
      'Ideal for high-converting company websites, product launches, or focused workflow prototypes.',
    features: [
      'Responsive UI & custom frontend engineering',
      'CMS, analytics & lead-capture integration',
      'Weekly preview links & launch QA',
      '100% source code & repo ownership',
    ],
    ctaLabel: 'Scope a sprint',
    prefillType: 'Website',
  },
  {
    id: 'custom',
    name: 'Custom Product Build',
    cadence: '4–10 WEEKS',
    priceInr: '₹2,50,000+',
    billingNote: 'Milestone-based · INR (excl. GST)',
    description:
      'End-to-end engineering for SaaS platforms, customer portals, Flutter apps, and AI workflows.',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Full-stack architecture & Supabase/Postgres DB',
      'Auth, role permissions, Razorpay/Stripe & AI flows',
      'Weekly staging builds, E2E testing & CI',
      'Production deployment & clean team handover',
    ],
    ctaLabel: 'Start a project',
    prefillType: 'Web App',
  },
  {
    id: 'retainer',
    name: 'Dedicated Studio Partner',
    cadence: 'MONTHLY RETAINER',
    priceInr: '₹1,50,000/mo',
    billingNote: 'Monthly · INR (excl. GST)',
    description:
      'Ongoing product engineering, new feature sprints, and AI integrations without full-time hiring overhead.',
    features: [
      'Dedicated senior product engineering capacity',
      'Async daily updates & weekly roadmap syncs',
      'Priority bug fixes, performance & infra care',
      'Pause or cancel anytime between cycles',
    ],
    ctaLabel: 'Book a retainer',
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
    retainer: 'Unlimited Sprints',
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
      'No account-manager middlemen. The engineers designing your architecture are the same ones writing and shipping the code.',
  },
  {
    title: 'Production-grade by default',
    description:
      'Clean TypeScript, React, Flutter, and Supabase foundations committed directly to your GitHub with zero vendor lock-in.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How does EditoLabs scope a custom project?',
    answer:
      'We start with a focused discovery call to map your business goals, user flows, and integrations. Within 48 hours, you receive a clear milestone breakdown, fixed INR estimate, and realistic timeline before any code is written.',
  },
  {
    question: 'What types of websites and software do you build?',
    answer:
      'We build fast company marketing sites, full-stack SaaS web apps, client portals, internal operations dashboards, Flutter mobile/desktop apps, and Gemini or Claude AI automation workflows.',
  },
  {
    question: 'How long does a typical build take?',
    answer:
      'Focused website sprints typically launch in 2–4 weeks. Custom web apps, portals, and AI-enabled MVPs usually take 4–10 weeks, delivered in weekly testable staging builds.',
  },
  {
    question: 'Do we own the source code and IP?',
    answer:
      'Yes—100%. All code is committed directly into your GitHub organization and deployed on your cloud, Supabase, and domain accounts from day one.',
  },
  {
    question: 'Can you integrate AI into our existing product?',
    answer:
      'Yes. We plug Gemini or Claude workflows (document parsing, grounded RAG search, triage, and automated drafting) cleanly into your current APIs and databases with strict schema validation.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Every project includes a clean handover with documentation and post-launch stabilization support. Teams that want continuous feature velocity can move onto a flexible monthly studio retainer.',
  },
];
