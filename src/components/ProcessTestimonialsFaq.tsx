import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, PROCESS_STEPS, TESTIMONIALS } from '../data/portfolioData';

export function ProcessTestimonialsFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {/* 4-Step Process Timeline */}
      <section
        id="process"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
              How We Work
            </p>
            <h2 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              A four-step cadence built for speed, clarity, and zero handoff drift.
            </h2>
          </div>

          <div className="relative mt-12">
            {/* Subtle horizontal desktop connector line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 left-0 right-0 hidden h-px bg-gradient-to-r from-indigo-500/40 via-cyan-400/40 to-transparent lg:block"
            />

            <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <li key={item.step} className="relative flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1426] font-mono text-sm font-semibold text-indigo-600 dark:text-cyan-300 tabular-nums shadow-sm">
                        {item.step}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-slate-200/80 dark:border-slate-800/80 pt-3.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Deliverable: <span className="text-slate-800 dark:text-slate-200">{item.deliverable}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section
        aria-labelledby="testimonials-heading"
        className="border-t border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-[#090F1D]/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
              Client Outcomes
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Trusted by founders, operators, and quantitative teams.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0D1426] p-6 sm:p-7"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-indigo-600 dark:text-cyan-400 tabular-nums">
                    {item.outcome}
                  </p>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
                  <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.role} <span aria-hidden="true">·</span> {item.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
                Common Questions
              </p>
              <h2 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Clarity before we kick off.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Everything from intellectual property and NDAs on trading systems to how engineering
                and SEO retainers are structured.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const panelId = `faq-panel-${idx}`;
                  const buttonId = `faq-trigger-${idx}`;

                  return (
                    <div key={faq.question}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleFaq(idx)}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-slate-950 dark:text-white hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-indigo-600 dark:text-cyan-400' : ''
                            }`}
                          />
                        </button>
                      </h3>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                        className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        {faq.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
