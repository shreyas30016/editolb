import { useState } from 'react';
import { Instagram, Mail, Menu, X } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/siteContent';
import { Logo } from './Logo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="btn-brand-gradient rounded-full px-4 py-2 text-[13px] font-semibold text-neutral-950"
          >
            Start a project
          </a>
          <a
            href={CONTACT_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram (${CONTACT_INFO.instagramHandle})`}
            title={`Instagram (${CONTACT_INFO.instagramHandle})`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-orange-300"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            aria-label={`Email ${CONTACT_INFO.email}`}
            title={`Email ${CONTACT_INFO.email}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-orange-300"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#08080a] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-zinc-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2.5">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-brand-gradient inline-flex flex-1 justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-neutral-950"
              >
                Start a project
              </a>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram (${CONTACT_INFO.instagramHandle})`}
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-orange-300"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label={`Email ${CONTACT_INFO.email}`}
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-orange-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
      />
    </header>
  );
}
