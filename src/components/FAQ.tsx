import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/siteContent';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="border-t border-white/[0.05] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <span className="text-[11px] font-semibold tracking-[0.14em] text-orange-400/90 uppercase">
              Common Questions
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleIndex(index)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold text-zinc-100 transition-colors group-hover:text-white sm:text-[15px]">
                      {item.question}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-orange-400 transition-colors group-hover:bg-orange-500/10">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-10 text-sm leading-relaxed text-zinc-400">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
