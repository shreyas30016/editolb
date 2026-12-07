export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  accent: 'amber' | 'orange' | 'coral';
  icon: 'globe' | 'layers' | 'cpu';
  features: string[];
  timeline: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  accent: 'amber' | 'orange' | 'coral';
}

export interface StudioPrinciple {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_NAV_LINKS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const BUILT_FOR_ITEMS: string[] = [
  'Company Websites',
  'SaaS Portals',
  'Internal Tools',
  'Mobile Apps',
  'Workflow Automation',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    title: 'Websites',
    description:
      'Company websites built to load fast, explain what you do clearly, and turn visitors into inquiries.',
    accent: 'amber',
    icon: 'globe',
    features: [
      'Marketing sites, landing pages, and product showcases',
      'Mobile-first layouts tested across phones and desktops',
      'Clean technical SEO, analytics, and fast page loads',
      'CMS setup so your team can update pages without a developer',
    ],
    timeline: 'Typical launch: 2–4 weeks',
  },
  {
    id: 'web-apps',
    title: 'Custom web apps',
    description:
      'Full-stack web software for customer portals, SaaS products, and day-to-day company operations.',
    accent: 'orange',
    icon: 'layers',
    features: [
      'SaaS dashboards, client portals, and booking or order systems',
      'Interactive React interfaces backed by Supabase or Postgres',
      'Auth, role permissions, billing, and payment gateways',
    ],
    timeline: 'Typical build: 4–10 weeks',
  },
  {
    id: 'software-ai',
    title: 'Custom software & AI',
    description:
      'Internal tools, API integrations, and cross-platform apps that cut manual work across your team.',
    accent: 'coral',
    icon: 'cpu',
    features: [
      'Internal workflow tools and automated reporting pipelines',
      'Practical Gemini & Claude features (search, triage, drafting)',
      'REST and webhook integrations with your CRM or accounting tools',
      'Cross-platform mobile and desktop apps built with Flutter',
    ],
    timeline: 'Scoped per workflow',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Scope the real problem',
    description:
      'We review your workflow, users, and constraints together, then agree on a concrete feature list, timeline, and fixed milestones before writing code.',
    accent: 'amber',
  },
  {
    number: '02',
    title: 'Ship in weekly milestones',
    description:
      'You get working staging links every week so you can click through features early, request adjustments, and see real progress instead of status slides.',
    accent: 'orange',
  },
  {
    number: '03',
    title: 'Launch, handoff & support',
    description:
      'We deploy to your cloud accounts, hand over clean source code and documentation, and stay available for updates or ongoing maintenance.',
    accent: 'coral',
  },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    title: 'You own 100% of the code',
    description:
      'Everything lives inside your GitHub organization, domains, and cloud accounts from day one—zero lock-in or proprietary hosting traps.',
  },
  {
    title: 'Direct access to the builders',
    description:
      'No sales reps or project-manager layers. The engineers designing your database and UI are the same people shipping your weekly releases.',
  },
  {
    title: 'Code your future team can read',
    description:
      'Structured TypeScript, React, Flutter, and Supabase foundations so an in-house developer can step in cleanly whenever you scale.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What types of projects does EditoLabs build?',
    answer:
      'We build company marketing websites, full-stack SaaS web apps, client portals, internal operations dashboards, Flutter mobile/desktop apps, and Gemini or Claude workflow integrations.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Marketing sites usually launch in 2–4 weeks. Custom web apps, portals, and MVPs typically take 4–10 weeks depending on scope and third-party integrations, broken into weekly milestone demos.',
  },
  {
    question: 'Who owns the source code and accounts?',
    answer:
      'You do, completely. We commit directly to your GitHub repository and deploy to your own Supabase, Vercel, or cloud accounts so you keep full IP ownership.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Send a short brief using the form below or email letsbuild@editolabs.co.in. We reply within 24 hours to set up a 20-minute call, clarify scope, and send a milestone breakdown.',
  },
];

export const CONTACT_INFO = {
  email: 'letsbuild@editolabs.co.in',
  instagram: 'https://www.instagram.com/editolabs.co.in/',
  instagramHandle: '@editolabs.co.in',
  location: 'Maharashtra, India',
  responseWindow: 'Within 24 hours',
  availability: 'Booking new builds for this month',
};
