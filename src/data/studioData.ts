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
      { label: 'Technical Spec', status: 'Signed Off' },
      { label: 'UI Design System', status: 'Approved' },
      { label: 'Sprint Schedule', status: 'Locked' },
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
    timeline: 'Launch Week',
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
    title: 'Clear scope before code.',
    description:
      'Every feature, milestone, and trade-off is agreed on upfront—no surprise invoices.',
    hasDiagram: true,
  },
  {
    title: 'Built around your workflow.',
    description:
      'Custom UI and data models tailored to how your team and customers actually operate.',
  },
  {
    title: 'Weekly working previews.',
    description:
      'You test live staging URLs every week instead of waiting months for a final reveal.',
  },
  {
    title: 'Full ownership & warranty.',
    description:
      '100% source code in your GitHub plus 30 days of free post-launch stabilization.',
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
    label: 'Architecture Blueprints',
    eyebrow: 'REFERENCE SYSTEMS',
    title: 'How We Architect Real Products',
    description:
      'Inspect our reference system blueprints across AI document pipelines, multi-tenant SaaS portals, and launch sites.',
    metric: '4 reference architectures',
    ctaLabel: 'View work & blueprints',
    ctaPath: '/work',
  },
  {
    id: 'engagement-tiers',
    label: 'INR Pricing',
    eyebrow: 'TRANSPARENT BILLING',
    title: 'Fixed Sprints & Studio Retainers',
    description:
      'Start with a ₹75,000+ focused sprint or a ₹2,50,000+ custom product build with 40/30/30 milestone billing and GST invoicing.',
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
      'Razorpay / Stripe subscriptions & GST invoice billing',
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
    id: 'freight-reconciliation',
    category: 'AI Systems',
    tag: 'REFERENCE ARCHITECTURE · AI PIPELINE',
    title: 'Automated Freight & Invoice Reconciliation',
    summary:
      'Blueprint for matching carrier invoices, LR slips, and POD PDFs against contracted rate cards before payout.',
    metricPrimary: 'Human-in-the-loop QA',
    architecture: 'PDF → Vector → ERP',
    metricLatency: '6-week blueprint',
    clientContext:
      'Logistics and distribution teams often spend hours each week reconciling multi-page carrier PDFs against rate sheets in spreadsheets.',
    highlights: [
      'OCR + Gemini structured extraction with line-item confidence flags',
      'Side-by-side discrepancy reviewer for finance sign-off',
      'Clean CSV / webhook export into existing accounting ledgers',
    ],
    delivery: 'Typical timeline: 5–6 weeks · Full-stack + AI',
  },
  {
    id: 'b2b-portal',
    category: 'Web Apps',
    tag: 'REFERENCE ARCHITECTURE · SAAS PORTAL',
    title: 'Multi-Tenant B2B Operations & Treasury Portal',
    summary:
      'Workspace blueprint unifying client onboarding, maker-checker approvals, payout schedules, and audit trails.',
    metricPrimary: 'Role-isolated RLS',
    architecture: 'React + Supabase',
    metricLatency: '8-week blueprint',
    clientContext:
      'Growing B2B service teams outgrow email approvals and shared spreadsheets when managing dozens of client accounts.',
    highlights: [
      'Supabase Row-Level Security isolating every client workspace',
      'Multi-step maker-checker approval workflows with real-time updates',
      'Exportable compliance logs and automated email notifications',
    ],
    delivery: 'Typical timeline: 6–8 weeks · React + Supabase',
  },
  {
    id: 'launch-site',
    category: 'Websites',
    tag: 'REFERENCE ARCHITECTURE · LAUNCH SITE',
    title: 'High-Speed SaaS & Company Launch Website',
    summary:
      'Marketing site architecture combining crisp interactive product storytelling, CMS editing, and fast page loads.',
    metricPrimary: 'SEO & CMS Ready',
    architecture: 'Edge Static + CMS',
    metricLatency: '3-week blueprint',
    clientContext:
      'Founders preparing for a product launch or enterprise outreach need a fast site their team can edit without filing dev tickets.',
    highlights: [
      'Responsive 60fps interactions tested across desktop and mobile',
      'Structured CMS collections for updates, docs, and landing pages',
      'Direct Web3Forms / CRM lead capture with spam protection',
    ],
    delivery: 'Typical timeline: 2–4 weeks · React + CMS',
  },
  {
    id: 'support-triage',
    category: 'AI Systems',
    tag: 'REFERENCE ARCHITECTURE · AI COPILOT',
    title: 'Cited Support Triage & Ticket Routing Copilot',
    summary:
      'Grounded assistant blueprint that drafts cited replies from your help docs and routes edge cases to engineers.',
    metricPrimary: 'Source-cited replies',
    architecture: 'Claude + pgvector',
    metricLatency: '5-week blueprint',
    clientContext:
      'Lean product teams get bogged down answering repetitive onboarding and configuration questions across email and support queues.',
    highlights: [
      'Vector search across release notes, SOPs, and resolved tickets',
      'Strict citation guardrails preventing unverified answers',
      'One-click escalation creating structured engineering tickets',
    ],
    delivery: 'Typical timeline: 4–6 weeks · Claude + pgvector',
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
      '100% source code & 30-day bug warranty',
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
      'Weekly staging builds, QA checks & CI',
      '30-day post-launch warranty & clean handover',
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
      'Async updates & weekly roadmap syncs',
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
      'We start with a 20-minute discovery call to map your goals and integrations. Within 48 hours you receive a fixed INR estimate and milestone plan. Projects are typically billed 40% at kickoff, 30% at staging beta, and 30% on final handover, with GST-compliant invoicing.',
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
