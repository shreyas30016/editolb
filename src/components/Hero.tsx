import { lazy, Suspense } from 'react';
import { HeroMobileBg } from './HeroMobileBg';

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-24 sm:pt-24 sm:pb-28">
      {/* Warm ambient glow on the right (desktop) */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute inset-0 hidden lg:block"
      />

      {/* Mobile & tablet living aurora + floating ember motes */}
      <HeroMobileBg />

      {/* Custom 3D extruded EditoLabs isometric E sculpture (desktop only) */}
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      {/* Top & bottom dissolve scrims so Hero melts seamlessly into surrounding sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-[#050506] via-[#050506]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#050506] via-[#050506]/75 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          {/* Location badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
            <span className="text-[10px] font-semibold tracking-[0.12em] text-zinc-300 uppercase sm:text-[11px]">
              Maharashtra, India &bull; Custom Software Studio
            </span>
          </div>

          {/* Display headline */}
          <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.75rem]">
            Custom apps built
            <br />
            around
            <br />
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-orange-500 bg-clip-text text-transparent">
              your business
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-[17px]">
            We design and build websites, web apps, and internal software for
            companies—from initial scope to launch and support.
          </p>

          {/* CTA row */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="btn-brand-gradient rounded-full px-6 py-3 text-sm font-semibold text-neutral-950"
            >
              Start a project
            </a>
            <a
              href="#services"
              className="rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
            >
              See our services
            </a>
          </div>

          {/* Engagement signals */}
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Fixed-scope milestones</span>
            </span>
            <span className="text-zinc-700">|</span>
            <span>Direct engineer access</span>
            <span className="text-zinc-700">|</span>
            <span>Web, mobile &amp; internal tools</span>
          </div>
        </div>
      </div>
    </section>
  );
}
