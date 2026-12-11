import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  WEEKLY_CADENCE,
  WORKFLOW_DIAGRAMS,
  WORKFLOW_STEPS,
} from '../data/studioData';
import type { RoutePath } from '../types';

interface WorkflowPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function WorkflowPage({ onNavigate }: WorkflowPageProps) {
  const [activeStepNum, setActiveStepNum] = useState(WORKFLOW_STEPS[0].number);
  const [activeDiagramId, setActiveDiagramId] = useState(
    WORKFLOW_DIAGRAMS[0].id
  );

  const activeStep =
    WORKFLOW_STEPS.find((s) => s.number === activeStepNum) ?? WORKFLOW_STEPS[0];
  const activeDiagram =
    WORKFLOW_DIAGRAMS.find((d) => d.id === activeDiagramId) ??
    WORKFLOW_DIAGRAMS[0];

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="solar-aurora-top pointer-events-none absolute inset-x-0 top-0 h-96"
      />

      <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
            Engineering Process
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            From raw brief to production release.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#a8a8b0] sm:text-lg">
            Every project follows five clear checkpoints with frequent working
            staging links and zero black-box surprises.
          </p>
          <div className="mt-5 inline-flex items-start gap-2.5 rounded-2xl border border-[#ffb800]/35 bg-[#ffb800]/10 px-4 py-2.5 text-xs font-medium text-[#fff3c4] sm:items-center sm:rounded-full sm:py-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffb800] sm:mt-0" />
            <span>
              Completion time depends on project complexity &mdash; your project
              might be ready within 1 week as well.
            </span>
          </div>
        </div>

        {/* 5-Step Horizontal Selector */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-5">
          {WORKFLOW_STEPS.map((step, idx) => {
            const isActive = step.number === activeStep.number;
            const isLast = idx === WORKFLOW_STEPS.length - 1;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStepNum(step.number)}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                  isLast ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isActive
                    ? 'border-[#ffb800] bg-[#161619]'
                    : 'border-white/10 bg-[#0e0e10] hover:border-white/25'
                }`}
              >
                <div className="font-mono-code text-xs font-semibold text-[#ffb800]">
                  {step.number}
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">
                  {step.title}
                </div>
                <div className="font-mono-code mt-1 text-[11px] text-[#a8a8b0]">
                  {step.timeline}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Bar */}
        <div className="mt-6 rounded-3xl border border-white/10 bg-[#0e0e10] p-6 sm:p-8">
          <div
            key={activeStep.number}
            className="animate-surface-enter flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
          >
            <div className="max-w-2xl">
              <span className="font-mono-code text-xs font-medium text-[#ffb800] uppercase">
                Stage {activeStep.number} &middot; {activeStep.timeline}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {activeStep.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a8a8b0]">
                {activeStep.summary}
              </p>
              <div className="font-mono-code mt-4 text-xs text-white/90">
                Deliverable:{' '}
                <span className="text-[#ffb800]">
                  {activeStep.deliverable}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-brand-gradient inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Book discovery call</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Weekly Delivery Rhythm */}
        <div className="mt-20">
          <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
            Sprint Cadence
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Weekly delivery rhythm
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {WEEKLY_CADENCE.map((item) => (
              <article
                key={item.day}
                className="rounded-2xl border border-white/10 bg-[#0e0e10] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs font-semibold text-[#ffb800]">
                    {item.day}
                  </span>
                  <span className="font-mono-code rounded-full border border-white/10 bg-[#161619] px-2.5 py-0.5 text-[10px] text-[#a8a8b0]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a8a8b0]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Custom Workflow Diagrams */}
        <div className="mt-20">
          <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
            Execution Blueprints
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Custom Workflow Diagrams
          </h2>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {WORKFLOW_DIAGRAMS.map((diag) => {
              const active = diag.id === activeDiagram.id;
              return (
                <button
                  key={diag.id}
                  type="button"
                  onClick={() => setActiveDiagramId(diag.id)}
                  className={`btn-press cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm ${
                    active
                      ? 'border-[#ffb800] bg-gradient-to-r from-[#ffb800] to-[#ff5500] text-[#050505]'
                      : 'border-white/10 bg-[#0e0e10] text-[#a8a8b0] hover:text-white'
                  }`}
                >
                  {diag.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-[#0e0e10] p-6 sm:p-7">
            <div key={activeDiagram.id} className="animate-surface-enter">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {activeDiagram.steps.map((step) => (
                  <div
                    key={step}
                    className="font-mono-code rounded-xl border border-white/10 bg-[#050505] p-4 text-xs font-semibold text-white"
                  >
                    <span className="text-[#ffb800]">
                      {step.split(' · ')[0]}
                    </span>
                    <div className="mt-1.5 font-sans text-sm font-semibold text-white">
                      {step.split(' · ')[1]}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm text-[#a8a8b0]">
                {activeDiagram.note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
