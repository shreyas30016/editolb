import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { CASE_STUDIES } from '../data/studioData';
import type { CaseStudy, RoutePath } from '../types';

interface WorkPageProps {
  onNavigate: (path: RoutePath, prefillType?: string) => void;
}

const CATEGORIES: Array<'All' | CaseStudy['category']> = [
  'All',
  'Mobile Apps',
  'Websites',
  'Web Apps',
  'AI Systems',
];

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | CaseStudy['category']
  >('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!activeStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStudy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStudy]);

  const visibleStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === selectedCategory);

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="solar-aurora-top pointer-events-none absolute inset-x-0 top-0 h-96"
      />

      <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
            Work &amp; Blueprints
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Real builds &amp; system blueprints.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#a8a8b0] sm:text-lg">
            We&apos;re a new studio—starting honestly with{' '}
            <span className="text-white">VSC OS</span>, a mobile app built for a
            local retail business, alongside sample blueprints showing how we
            structure client websites, portals, and AI workflows.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`btn-press cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm ${
                  active
                    ? 'border-[#ffb800] bg-gradient-to-r from-[#ffb800] to-[#ff5500] text-[#050505]'
                    : 'border-white/10 bg-[#0e0e10] text-[#a8a8b0] hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2x2 Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleStudies.map((study) => {
            const isShipped = study.kind === 'shipped';
            return (
              <button
                key={study.id}
                type="button"
                onClick={() => setActiveStudy(study)}
                className={`btn-press group flex cursor-pointer flex-col justify-between rounded-3xl border bg-[#0e0e10] p-6 text-left hover:bg-[#161619] sm:p-7 ${
                  isShipped
                    ? 'border-emerald-500/40 hover:border-emerald-400/70'
                    : 'border-white/10 hover:border-[#ffb800]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-code text-[11px] font-medium tracking-[0.12em] uppercase ${
                        isShipped ? 'text-emerald-400' : 'text-[#ffb800]'
                      }`}
                    >
                      {study.tag}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#a8a8b0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ffb800]" />
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-white">
                    {study.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a8a8b0]">
                    {study.summary}
                  </p>
                </div>

                <div className="font-mono-code mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs">
                  <span
                    className={
                      isShipped ? 'text-emerald-400' : 'text-[#ffb800]'
                    }
                  >
                    {study.metricPrimary}
                  </span>
                  <span className="text-white/20">&bull;</span>
                  <span className="text-white/80">{study.architecture}</span>
                  <span className="text-white/20">&bull;</span>
                  <span className="text-[#a8a8b0]">{study.metricLatency}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Detail Modal */}
      {activeStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="animate-modal-enter w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0e0e10] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`font-mono-code text-xs font-medium tracking-[0.12em] uppercase ${
                    activeStudy.kind === 'shipped'
                      ? 'text-emerald-400'
                      : 'text-[#ffb800]'
                  }`}
                >
                  {activeStudy.tag}
                </span>
                <h2
                  id="case-study-title"
                  className="mt-1.5 text-2xl font-bold text-white"
                >
                  {activeStudy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                aria-label="Close details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#a8a8b0] transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="font-mono-code text-[11px] tracking-[0.12em] text-white/60 uppercase">
                  Context
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a8a8b0]">
                  {activeStudy.clientContext}
                </p>
              </div>

              <div>
                <div className="font-mono-code text-[11px] tracking-[0.12em] text-white/60 uppercase">
                  Key Highlights
                </div>
                <ul className="mt-2.5 space-y-2">
                  {activeStudy.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-white/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ffb800]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#050505] p-3.5">
                  <div className="font-mono-code text-[10px] tracking-[0.12em] text-[#a8a8b0] uppercase">
                    Status &amp; Scope
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {activeStudy.delivery}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#050505] p-3.5">
                  <div className="font-mono-code text-[10px] tracking-[0.12em] text-[#a8a8b0] uppercase">
                    Stack &amp; Focus
                  </div>
                  <div className="mt-1 text-sm font-semibold text-emerald-400">
                    {activeStudy.metricPrimary} &middot;{' '}
                    {activeStudy.architecture}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const categoryMap: Record<CaseStudy['category'], string> = {
                    'Mobile Apps': 'Web App',
                    Websites: 'Website',
                    'Web Apps': 'Web App',
                    'AI Systems': 'AI Software',
                  };
                  const type = categoryMap[activeStudy.category];
                  setActiveStudy(null);
                  onNavigate('/contact', type);
                }}
                className="btn-brand-gradient inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Build something similar</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
