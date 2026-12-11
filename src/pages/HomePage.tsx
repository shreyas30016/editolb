import { lazy, Suspense, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  FileCheck2,
  Minus,
  Plus,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import {
  HOME_FAQS,
  HOME_FEATURE_TABS,
  ORBITAL_STAGES,
  VALUE_CARDS,
} from '../data/studioData';
import type { RoutePath } from '../types';

const VALUE_ICONS = [FileCheck2, Workflow, Eye, ShieldCheck];

const HeroScene3D = lazy(() =>
  import('../components/HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeStageId, setActiveStageId] = useState(ORBITAL_STAGES[0].id);
  const [activeFeatureId, setActiveFeatureId] = useState(
    HOME_FEATURE_TABS[0].id
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeStage =
    ORBITAL_STAGES.find((s) => s.id === activeStageId) ?? ORBITAL_STAGES[0];
  const activeFeature =
    HOME_FEATURE_TABS.find((t) => t.id === activeFeatureId) ??
    HOME_FEATURE_TABS[0];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div
          aria-hidden="true"
          className="solar-aurora-hero pointer-events-none absolute inset-0 hidden lg:block"
        />

        {/* Mobile animated gradient backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden"
        >
          <div className="mobile-gradient-sweep absolute inset-0" />
          <div className="mobile-gradient-orb-a absolute -top-16 -right-16 h-72 w-72 rounded-full blur-2xl" />
          <div className="mobile-gradient-orb-b absolute -bottom-20 -left-16 h-64 w-64 rounded-full blur-2xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0e0e10]/80 px-4 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffb800]" />
                <span className="font-mono-code text-[11px] font-medium tracking-wider text-white/90">
                  EditoLabs &middot; Maharashtra, India
                </span>
              </div>

              <h1 className="animate-hero-lead text-[34px] leading-[1.12] font-extrabold tracking-[-0.025em] text-white sm:text-5xl lg:text-[62px] lg:leading-[1.09]">
                Your product has an{' '}
                <span className="bg-gradient-to-r from-[#fff3c4] via-[#ffb800] to-[#ff5500] bg-clip-text text-transparent">
                  engineering
                </span>{' '}
                team now.
              </h1>

              <p className="animate-hero-support mt-6 max-w-xl text-[16px] leading-relaxed text-[#a8a8b0] sm:text-lg">
                EditoLabs designs and builds custom websites, web applications,
                and AI software around your exact workflow—from initial scope to
                production launch.
              </p>

              <div className="animate-hero-support mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="btn-brand-gradient inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/workflow')}
                  className="btn-press cursor-pointer rounded-full border border-white/15 bg-[#0e0e10]/80 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:border-white/30 hover:bg-[#161619]"
                >
                  Explore workflow
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#a8a8b0]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Fixed-scope milestones</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffb800]" />
                  <span>Direct engineer access</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  <span>Web, mobile &amp; AI tools</span>
                </span>
              </div>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="flex flex-col items-center lg:col-span-5">
              {/* 3D Animated EditoLabs Emblem (tablet/desktop >= 768px) */}
              <div className="hidden h-[260px] w-full md:block lg:h-[360px]">
                <Suspense fallback={null}>
                  <HeroScene3D />
                </Suspense>
              </div>

              {/* Unified Studio Summary Card (one cohesive card on mobile & desktop) */}
              <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e10]/85 backdrop-blur-xl md:mt-2">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-2.5 md:hidden">
                  <span className="font-mono-code text-[10px] font-semibold tracking-[0.12em] text-[#ffb800] uppercase">
                    Core Stack
                  </span>
                  <span className="font-mono-code text-[11px] text-white/90">
                    React &middot; Flutter &middot; Supabase &middot; AI
                  </span>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/10 px-2 py-3.5 text-center sm:px-4">
                  <div className="px-1.5 sm:px-2">
                    <div className="font-mono-code text-[10px] tracking-[0.08em] text-[#a8a8b0] uppercase">
                      Cadence
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white sm:text-sm">
                      Weekly Builds
                    </div>
                  </div>
                  <div className="px-1.5 sm:px-2">
                    <div className="font-mono-code text-[10px] tracking-[0.08em] text-[#a8a8b0] uppercase">
                      Ownership
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white sm:text-sm">
                      100% Client IP
                    </div>
                  </div>
                  <div className="px-1.5 sm:px-2">
                    <div className="font-mono-code text-[10px] tracking-[0.08em] text-[#a8a8b0] uppercase">
                      Status
                    </div>
                    <div className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#ffb800] sm:text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span className="whitespace-nowrap">Active Sprint</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Orbital Workflow Preview */}
      <section className="relative overflow-hidden border-t border-white/10 py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="solar-aurora-orbit pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* Concentric Ring Container */}
          <div className="relative mx-auto max-w-3xl">
            {/* Orbital stage selector pills */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
              {ORBITAL_STAGES.map((stage) => {
                const isActive = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`btn-press cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm ${
                      isActive
                        ? 'border-[#ffb800] bg-gradient-to-r from-[#ffb800] to-[#ff5500] text-[#050505] shadow-[0_0_24px_-4px_rgba(255,184,0,0.5)]'
                        : 'border-white/10 bg-[#0e0e10]/85 text-[#a8a8b0] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {stage.verb}
                  </button>
                );
              })}
            </div>

            {/* Central Stage Card with smooth crossfade and stage progress */}
            <div className="relative rounded-3xl border border-white/10 bg-[#0e0e10]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div
                key={activeStage.id}
                className="animate-surface-enter"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="font-mono-code text-xs font-medium tracking-[0.12em] text-[#ffb800] uppercase">
                    {activeStage.stageCode}
                  </span>
                  <span className="font-mono-code rounded-full border border-white/10 bg-[#161619] px-3 py-1 text-xs text-[#a8a8b0]">
                    {activeStage.timeline}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white">
                  {activeStage.title}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                  {activeStage.milestones.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050505]/75 px-4 py-3 sm:block sm:p-4"
                    >
                      <div className="text-xs font-medium text-[#a8a8b0]">
                        {item.label}
                      </div>
                      <div className="font-mono-code text-xs font-semibold text-[#ffb800] sm:mt-1.5 sm:text-sm">
                        {item.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your vision. Shipped cleanly.
            </h2>
            <p className="mt-3 text-base text-[#a8a8b0]">
              Start with a brief and a working roadmap.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/workflow')}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#ffb800] transition-colors hover:text-[#fff3c4]"
            >
              <span>Inspect full delivery cadence</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. "More than just code." Value Grid */}
      <section className="border-t border-white/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
              Engineering Standards
            </span>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              More than just code.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {VALUE_CARDS.map((card, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <article
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0e0e10] bg-[radial-gradient(circle_at_top_left,rgba(255,184,0,0.06),transparent_60%)] p-5 transition-colors hover:border-[#ffb800]/40 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ffb800]/25 bg-[#ffb800]/10 text-[#ffb800]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono-code text-xs font-semibold text-white/35">
                        {card.number}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#a8a8b0]">
                      {card.description}
                    </p>
                  </div>

                  <div className="font-mono-code mt-5 border-t border-white/[0.08] pt-3.5 text-[11px] font-medium text-[#ffb800]/90">
                    {card.highlight}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Custom Features & Workflow Modules */}
      <section className="border-t border-white/10 py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
              Studio Modules
            </span>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Custom Features &amp; Workflow Modules
            </h2>

            <div className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-full border border-white/10 bg-[#0e0e10] p-1.5">
              {HOME_FEATURE_TABS.map((tab) => {
                const active = tab.id === activeFeature.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFeatureId(tab.id)}
                    className={`btn-press cursor-pointer rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
                      active
                        ? 'bg-gradient-to-r from-[#ffb800] to-[#ff5500] text-[#050505]'
                        : 'text-[#a8a8b0] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-[#0e0e10] p-6 sm:p-10">
            <div
              key={activeFeature.id}
              className="animate-surface-enter flex flex-col justify-between gap-6 md:flex-row md:items-center"
            >
              <div className="max-w-xl">
                <span className="font-mono-code text-[11px] font-medium tracking-[0.14em] text-[#ffb800] uppercase">
                  {activeFeature.eyebrow}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {activeFeature.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#a8a8b0]">
                  {activeFeature.description}
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 md:items-end">
                <span className="font-mono-code rounded-full border border-[#ffb800]/40 bg-[#ffb800]/10 px-3.5 py-1.5 text-xs font-medium text-[#ffb800]">
                  {activeFeature.metric}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(activeFeature.ctaPath)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#ffb800]"
                >
                  <span>{activeFeature.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#ffb800]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ Section (2-column) */}
      <section id="home-faq" className="border-t border-white/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
                Common Questions
              </span>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#a8a8b0]">
                Clear answers on scoping, timelines, INR pricing, and source
                code ownership before we start.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[15px] font-semibold text-white sm:text-base">
                        {item.question}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#ffb800] transition-colors hover:bg-white/5">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="animate-surface-enter mt-3 pr-8 text-sm leading-relaxed text-[#a8a8b0]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Band */}
      <section className="relative overflow-hidden border-t border-white/10 py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="solar-aurora-cta pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            What&apos;s next for you?
          </h2>
          <p className="mt-4 text-base text-[#a8a8b0] sm:text-lg">
            Share your idea. Tell us what you want to build.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-brand-gradient inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
