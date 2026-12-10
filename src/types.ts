export type RoutePath =
  | '/'
  | '/services'
  | '/workflow'
  | '/work'
  | '/pricing'
  | '/about'
  | '/contact';

export type AudienceMode = 'founders' | 'teams';

export interface NavLink {
  label: string;
  path: RoutePath;
}

export interface OrbitalStage {
  id: string;
  verb: string;
  stageCode: string;
  timeline: string;
  title: string;
  milestones: Array<{ label: string; status: string }>;
}

export interface ValueCardItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface FeatureTabItem {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  ctaLabel: string;
  ctaPath: RoutePath;
}

export interface ServicePillar {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  deliverables: string[];
  timeline: string;
  stack: string[];
}

export interface ServiceModule {
  id: string;
  label: string;
  title: string;
  summary: string;
  includes: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  timeline: string;
  summary: string;
  deliverable: string;
}

export interface WeeklyCadenceItem {
  day: string;
  badge: string;
  title: string;
  description: string;
}

export interface WorkflowDiagram {
  id: string;
  label: string;
  steps: string[];
  note: string;
}

export interface CaseStudy {
  id: string;
  category: 'Mobile Apps' | 'Websites' | 'Web Apps' | 'AI Systems';
  kind: 'shipped' | 'blueprint';
  tag: string;
  title: string;
  summary: string;
  metricPrimary: string;
  architecture: string;
  metricLatency: string;
  clientContext: string;
  highlights: string[];
  delivery: string;
}

export interface PricingTier {
  id: string;
  name: string;
  cadence: string;
  priceInr: string;
  billingNote: string;
  description: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  prefillType: string;
}

export interface ComparisonRow {
  feature: string;
  sprint: string;
  custom: string;
  retainer: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
