import { STUDIO_CONTACT } from '../data/studioData';
import type { AudienceMode, RoutePath } from '../types';
import { Logo } from './Logo';

interface FooterProps {
  audienceMode: AudienceMode;
  onChangeAudience: (mode: AudienceMode) => void;
  onNavigate: (path: RoutePath) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function Footer({
  audienceMode,
  onChangeAudience,
  onNavigate,
  onOpenLegal,
}: FooterProps) {
  const tagline =
    audienceMode === 'founders'
      ? 'A custom engineering studio helping founders launch high-conviction products from zero to one.'
      : 'A senior product engineering partner scaling architecture, AI workflows, and velocity for teams.';

  const linkClass =
    'text-[13px] text-[#a8a8b0] transition-colors hover:text-white cursor-pointer';

  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand + Audience toggle */}
          <div className="lg:col-span-5">
            <Logo onClick={() => onNavigate('/')} />
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#a8a8b0]">
              {tagline}
            </p>

            <div
              className="mt-6 inline-flex rounded-full border border-white/10 bg-[#0e0e10] p-1"
              role="group"
              aria-label="Audience mode"
            >
              <button
                type="button"
                onClick={() => onChangeAudience('founders')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  audienceMode === 'founders'
                    ? 'bg-white text-[#050505]'
                    : 'text-[#a8a8b0] hover:text-white'
                }`}
              >
                For Founders
              </button>
              <button
                type="button"
                onClick={() => onChangeAudience('teams')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  audienceMode === 'teams'
                    ? 'bg-white text-[#050505]'
                    : 'text-[#a8a8b0] hover:text-white'
                }`}
              >
                For Teams
              </button>
            </div>
          </div>

          {/* 3 Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <div className="font-mono-code text-[11px] font-medium tracking-[0.14em] text-white/60 uppercase">
                Capabilities
              </div>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className={linkClass}
                  >
                    Websites
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className={linkClass}
                  >
                    Custom Web Apps
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className={linkClass}
                  >
                    AI &amp; Automation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className={linkClass}
                  >
                    UI/UX Systems
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono-code text-[11px] font-medium tracking-[0.14em] text-white/60 uppercase">
                Studio
              </div>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/workflow')}
                    className={linkClass}
                  >
                    Workflow
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className={linkClass}
                  >
                    Selected Work
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/pricing')}
                    className={linkClass}
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className={linkClass}
                  >
                    About
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="font-mono-code text-[11px] font-medium tracking-[0.14em] text-white/60 uppercase">
                Connect
              </div>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className={linkClass}
                  >
                    Start a Project
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('/');
                      window.setTimeout(() => {
                        document
                          .getElementById('home-faq')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                    className={linkClass}
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="font-mono-code block text-xs font-medium text-[#ffb800] transition-colors hover:text-[#fff3c4]"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] text-[#a8a8b0] transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[#ffb800]"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>Instagram</span>
                  </a>
                </li>
                <li className="text-[13px] text-[#a8a8b0]">
                  {STUDIO_CONTACT.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#a8a8b0] sm:flex-row sm:items-center">
          <span>&copy; 2026 EditoLabs. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
