import { lazy, Suspense } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EditoMark } from '../components/Logo';
import { STUDIO_CONTACT, STUDIO_PRINCIPLES } from '../data/studioData';
import type { RoutePath } from '../types';

const HeroScene3D = lazy(() =>
  import('../components/HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="solar-aurora-top pointer-events-none absolute inset-x-0 top-0 h-96"
      />

      <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
              Studio Story
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Starting lean. Building honestly.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a8a8b0] sm:text-lg">
              EditoLabs is a new, independent software studio based in{' '}
              <span className="text-white">{STUDIO_CONTACT.location}</span>. It
              started right at home—after building{' '}
              <span className="text-white">VSC OS</span>, a mobile app for our
              father&apos;s retail shop, we set out to build practical websites,
              apps, and tools for small businesses and founders.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a8a8b0]">
              Because we&apos;re early and founder-led, every client gets our
              undivided attention, transparent milestone pricing, and clean
              React, TypeScript, Flutter, and Supabase code committed straight
              into your own GitHub repository.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="btn-brand-gradient inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                <span>Work with us</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0e0e10] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#ffb800]/50 hover:text-[#ffb800]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 text-[#ffb800]"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{STUDIO_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* Desktop/tablet 3D showcase */}
            <div className="relative mx-auto hidden aspect-square max-w-md flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0e0e10] p-6 md:flex">
              <div className="h-full w-full pb-8">
                <Suspense fallback={null}>
                  <HeroScene3D />
                </Suspense>
              </div>
              <div className="font-mono-code pointer-events-none absolute bottom-5 text-xs text-[#a8a8b0]">
                {STUDIO_CONTACT.location} &middot; Independent Studio
              </div>
            </div>

            {/* Mobile compact studio badge card */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0e0e10] p-5 md:hidden">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#050505]">
                  <EditoMark className="h-7 w-7" />
                </span>
                <div>
                  <div className="text-sm font-bold text-white">EditoLabs</div>
                  <div className="font-mono-code mt-0.5 text-[11px] text-[#a8a8b0]">
                    {STUDIO_CONTACT.location} &middot; Independent Studio
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
            Principles
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white">How we operate</h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDIO_PRINCIPLES.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0e0e10] p-6"
              >
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a8a8b0]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
