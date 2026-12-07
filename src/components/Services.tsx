import { CheckCircle2, Cpu, Globe, Layers } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';

const ACCENT_STYLES: Record<
  ServiceItem['accent'],
  {
    cardGlow: string;
    iconBox: string;
    checkColor: string;
  }
> = {
  amber: {
    cardGlow:
      'bg-[radial-gradient(circle_at_15%_10%,rgba(234,179,8,0.12),transparent_55%)]',
    iconBox: 'border-amber-500/30 bg-amber-500/15 text-amber-400',
    checkColor: 'text-amber-400',
  },
  orange: {
    cardGlow:
      'bg-[radial-gradient(circle_at_15%_10%,rgba(249,115,22,0.13),transparent_55%)]',
    iconBox: 'border-orange-500/30 bg-orange-500/15 text-orange-400',
    checkColor: 'text-orange-400',
  },
  coral: {
    cardGlow:
      'bg-[radial-gradient(circle_at_15%_10%,rgba(234,88,12,0.12),transparent_55%)]',
    iconBox: 'border-orange-400/30 bg-orange-600/15 text-orange-300',
    checkColor: 'text-orange-400',
  },
};

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  if (icon === 'globe') return <Globe className="h-4 w-4" />;
  if (icon === 'layers') return <Layers className="h-4 w-4" />;
  return <Cpu className="h-4 w-4" />;
}

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <span className="text-[11px] font-semibold tracking-[0.14em] text-orange-400/90 uppercase">
              What We Build
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Practical software built around how your team and customers actually
            work.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => {
            const styles = ACCENT_STYLES[service.accent];
            return (
              <article
                key={service.id}
                className={`card-obsidian ${styles.cardGlow} flex flex-col justify-between rounded-2xl p-6 sm:p-7`}
              >
                <div>
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${styles.iconBox}`}
                  >
                    <ServiceIcon icon={service.icon} />
                  </div>

                  <h3 className="font-display mt-6 text-xl font-bold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-400">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] leading-snug text-zinc-300"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${styles.checkColor}`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/[0.06] pt-4 text-xs font-medium text-zinc-500">
                  {service.timeline}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
