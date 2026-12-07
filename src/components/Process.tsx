import { PROCESS_STEPS, type ProcessStep } from '../data/siteContent';

const STEP_BADGE_STYLES: Record<ProcessStep['accent'], string> = {
  amber:
    'border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-[0_0_20px_-6px_rgba(245,158,11,0.5)]',
  orange:
    'border-orange-500/40 bg-orange-500/10 text-orange-400 shadow-[0_0_20px_-6px_rgba(249,115,22,0.5)]',
  coral:
    'border-orange-600/40 bg-orange-600/10 text-orange-400 shadow-[0_0_20px_-6px_rgba(234,88,12,0.5)]',
};

export function Process() {
  return (
    <section id="process" className="border-t border-white/[0.05] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="text-[11px] font-semibold tracking-[0.14em] text-amber-400/90 uppercase">
              How We Work
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From idea to production
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            A straightforward three-step process with weekly demos and clear
            ownership.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Connecting gradient line across step badges on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[3.25rem] right-12 left-12 hidden h-px bg-gradient-to-r from-amber-500/40 via-orange-500/35 to-orange-600/10 md:block"
          />

          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="card-obsidian relative flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="relative z-10 inline-flex">
                  <span
                    className={`font-display flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold tracking-wider backdrop-blur-sm ${STEP_BADGE_STYLES[step.accent]}`}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-lg font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-400">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
