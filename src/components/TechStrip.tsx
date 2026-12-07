import { BUILT_FOR_ITEMS } from '../data/siteContent';

export function TechStrip() {
  return (
    <section
      aria-label="What We Build For"
      className="relative bg-gradient-to-b from-[#050506] via-[#070709] to-[#050506]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-6 py-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          <span className="text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
            Built For
          </span>
        </div>

        <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 sm:gap-x-9">
          {BUILT_FOR_ITEMS.map((item) => (
            <li
              key={item}
              className="font-display text-sm font-semibold tracking-tight text-zinc-300 transition-colors hover:text-white"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
      />
    </section>
  );
}
