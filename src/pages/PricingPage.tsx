import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PRICING_COMPARISON, PRICING_TIERS } from '../data/studioData';
import type { RoutePath } from '../types';

interface PricingPageProps {
  onNavigate: (path: RoutePath, prefillType?: string, prefillBudget?: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="solar-aurora-top pointer-events-none absolute inset-x-0 top-0 h-96"
      />

      <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-2xl">
          <span className="font-mono-code text-xs font-medium tracking-[0.14em] text-[#ffb800] uppercase">
            Engagement Models
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Transparent scope. Predictable delivery.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#a8a8b0] sm:text-lg">
            All engagements are priced in Indian Rupees (INR), billed in clear
            milestones, and include 100% client code ownership plus a 30-day
            post-launch bug warranty.
          </p>
        </div>

        {/* Billing, Warranty & Terms Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0e0e10]/80 px-5 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-2 sm:py-5">
          <div className="py-3.5 sm:px-5 sm:py-0">
            <div className="font-mono-code text-[11px] font-medium tracking-[0.12em] text-[#ffb800] uppercase">
              Milestone Billing
            </div>
            <div className="mt-1 text-sm font-semibold text-white">
              40% Kickoff &middot; 30% Beta &middot; 30% Handover
            </div>
          </div>
          <div className="py-3.5 sm:px-5 sm:py-0">
            <div className="font-mono-code text-[11px] font-medium tracking-[0.12em] text-[#ffb800] uppercase">
              Post-Launch Support
            </div>
            <div className="mt-1 text-sm font-semibold text-white">
              30-day free bug-fix &amp; stabilization warranty
            </div>
          </div>
          <div className="py-3.5 sm:px-5 sm:py-0">
            <div className="font-mono-code text-[11px] font-medium tracking-[0.12em] text-[#ffb800] uppercase">
              Agreement &amp; IP
            </div>
            <div className="mt-1 text-sm font-semibold text-white">
              Written scope &middot; 100% GitHub &amp; cloud ownership
            </div>
          </div>
        </div>

        {/* 3-Column Tier Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-3xl border bg-[#0e0e10] p-7 sm:p-8 ${
                tier.highlighted
                  ? 'border-[#ffb800]/60 shadow-[0_0_40px_-12px_rgba(255,184,0,0.3)]'
                  : 'border-white/10'
              }`}
            >
              {tier.badge && (
                <span className="font-mono-code absolute -top-3 right-7 rounded-full bg-gradient-to-r from-[#ffb800] to-[#ff5500] px-3 py-1 text-[11px] font-bold text-[#050505] uppercase">
                  {tier.badge}
                </span>
              )}

              <div>
                <span className="font-mono-code text-xs font-medium tracking-[0.12em] text-[#ffb800] uppercase">
                  {tier.cadence}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  {tier.name}
                </h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    {tier.priceInr}
                  </span>
                </div>
                <div className="font-mono-code mt-1 text-[11px] text-[#a8a8b0]">
                  {tier.billingNote}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#a8a8b0]">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-white/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ffb800]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/contact',
                      tier.prefillType,
                      tier.id === 'sprint'
                        ? '₹15k – ₹35k'
                        : tier.id === 'custom'
                          ? '₹35k – ₹75k'
                          : '₹15k – ₹35k'
                    )
                  }
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                    tier.highlighted
                      ? 'btn-brand-gradient'
                      : 'border border-white/15 bg-[#161619] text-white hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Compare engagement tiers
          </h2>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#0e0e10]">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase">
                  <th className="font-mono-code sticky left-0 bg-[#0e0e10] px-5 py-4 font-medium tracking-wider text-[#a8a8b0] sm:px-6">
                    Capability
                  </th>
                  <th className="px-6 py-4 font-bold text-white">
                    Website Sprint
                  </th>
                  <th className="px-6 py-4 font-bold text-[#ffb800]">
                    Custom App / MVP
                  </th>
                  <th className="px-6 py-4 font-bold text-white">
                    Monthly Support
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {PRICING_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="sticky left-0 bg-[#0e0e10] px-5 py-4 font-medium text-white sm:px-6">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-[#a8a8b0]">{row.sprint}</td>
                    <td className="px-6 py-4 font-medium text-white">
                      {row.custom}
                    </td>
                    <td className="px-6 py-4 text-[#a8a8b0]">{row.retainer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
