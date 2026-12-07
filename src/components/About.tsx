import { STUDIO_PRINCIPLES } from '../data/siteContent';

export function About() {
  return (
    <section id="about" className="border-t border-white/[0.05] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-orange-400/90 uppercase">
                About EditoLabs
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Small team, direct engineering.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-zinc-300">
              EditoLabs is an independent software studio based in Maharashtra,
              India. Instead of passing your project through sales layers or
              rotating contractors, the engineers designing your system are the
              same ones writing the code and shipping weekly builds.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STUDIO_PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
            >
              <h3 className="font-display text-base font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
