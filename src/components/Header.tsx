import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { HEADER_NAV_LINKS } from '../data/studioData';
import type { RoutePath } from '../types';
import { Logo } from './Logo';

interface HeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/85 backdrop-blur-xl"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 md:h-20 lg:px-8">
        <Logo onClick={() => handleNav('/')} />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {HEADER_NAV_LINKS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#ffb800]'
                    : 'text-[#a8a8b0] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="btn-press flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0e0e10] text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="animate-surface-enter border-t border-white/10 bg-[#0e0e10] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {HEADER_NAV_LINKS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  className={`rounded-lg px-2 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/5 text-[#ffb800]'
                      : 'text-[#a8a8b0] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact');
              }}
              className="btn-brand-gradient mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
