import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_MODULES, SERVICE_PILLARS } from '../data/studioData';
import type { RoutePath } from '../types';

interface ServicesPageProps {
  onNavigate: (path: RoutePath, prefillType?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeModuleId, setActiveModuleId] = useState(SERVICE_MODULES[0].id);
  const activeModule =
    SERVICE_MODULES.find((m) => m.id === activeModuleId) ?? SERVICE_MODULES[0];

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="solar-aurora-top pointer-events-none absolute inset-x-0 top-0 h-96"
      />

      <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
            Capabilities
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Software shaped around your business.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#a8a8b0] sm:text-lg">
            From marketing sites to full-stack SaaS portals and AI document
            workflows—engineered end to end.
          </p>
        </div>

        {/* 3 Pillar Rows */}
        <div className="mt-14 space-y-6">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="rounded-3xl border border-white/10 bg-[#0e0e10]/90 p-5 backdrop-blur-md transition-colors hover:border-[#ffb800]/40 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
                      {pillar.number} &middot; {pillar.eyebrow}
                    </span>
                    <h2 className="mt-2.5 text-2xl font-bold text-white">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#a8a8b0]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          '/contact',
                          pillar.number === '01'
                            ? 'Website'
                            : pillar.number === '02'
                              ? 'Web App'
                              : 'AI Software'
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#ffb800] transition-colors hover:text-[#fff3c4]"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-2xl border border-white/10 bg-[#050505]/70 p-5">
                    <div className="font-mono-code text-[11px] font-medium tracking-[0.12em] text-white/60 uppercase">
                      Core Deliverables
                    </div>
                    <ul className="mt-3.5 space-y-2.5">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] text-[#a8a8b0]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ffb800]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#050505]/70 p-5">
                    <div>
                      <div className="font-mono-code text-[11px] font-medium tracking-[0.12em] text-white/60 uppercase">
                        Target Timeline
                      </div>
                      <div className="mt-2 text-base font-bold text-white">
                        {pillar.timeline}
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="font-mono-code mb-2.5 text-[11px] font-medium tracking-[0.12em] text-white/60 uppercase">
                        Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {pillar.stack.map((tech) => {
                          const isCustom = tech === 'Custom Stack';
                          return (
                            <span
                              key={tech}
                              className={`font-mono-code rounded-full border px-3 py-1 text-xs ${
                                isCustom
                                  ? 'border-[#ffb800]/45 bg-[#ffb800]/10 text-[#ffb800]'
                                  : 'border-white/10 bg-[#161619] text-white/90'
                              }`}
                            >
                              {isCustom ? '+ Custom Stack' : tech}
                            </span>
                          );
                        })}
                      </div>
                      <p className="mt-3 text-xs text-[#a8a8b0]">
                        Adaptable to your existing codebase, APIs, or preferred
                        tech stack.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Feature Modules */}
        <div className="mt-20">
          <div className="max-w-xl">
            <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
              Architecture Modules
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Custom Feature Modules
            </h2>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {SERVICE_MODULES.map((mod) => {
              const active = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`btn-press cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm ${
                    active
                      ? 'border-[#ffb800] bg-gradient-to-r from-[#ffb800] to-[#ff5500] text-[#050505]'
                      : 'border-white/10 bg-[#0e0e10] text-[#a8a8b0] hover:text-white'
                  }`}
                >
                  {mod.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-[#0e0e10] p-6 sm:p-7">
            <div key={activeModule.id} className="animate-surface-enter">
              <h3 className="text-xl font-bold text-white">
                {activeModule.title}
              </h3>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#a8a8b0]">
                {activeModule.summary}
              </p>
              <p className="font-mono-code mt-4 text-xs text-[#ffb800]">
                {activeModule.includes}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#0e0e10] p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-2xl font-bold text-white">
              Need a custom technical scope?
            </h3>
            <p className="mt-1.5 text-sm text-[#a8a8b0]">
              Share your requirements and get an engineering breakdown in 48
              hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="btn-brand-gradient inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
