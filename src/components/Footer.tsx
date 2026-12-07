import { Instagram } from 'lucide-react';
import { CONTACT_INFO, FOOTER_NAV_LINKS } from '../data/siteContent';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#040405] pt-14 pb-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Logo />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
              Independent software studio in Maharashtra, India building custom
              websites, web apps, and internal tools for growing companies.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
              Navigation
            </div>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
              Contact
            </div>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-medium text-orange-400 transition-colors hover:text-orange-300"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EditoLabs on Instagram"
                  className="inline-flex items-center gap-1.5 font-medium text-zinc-300 transition-colors hover:text-orange-300"
                >
                  <Instagram className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{CONTACT_INFO.instagramHandle}</span>
                </a>
              </li>
              <li className="text-zinc-400">{CONTACT_INFO.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <span>&copy; 2026 EditoLabs. All rights reserved.</span>
          <span className="text-xs text-zinc-600">
            Maharashtra, India
          </span>
        </div>
      </div>
    </footer>
  );
}
