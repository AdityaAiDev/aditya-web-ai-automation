import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
            Core Services
          </p>
          <h2 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Six specialized offerings designed to build, automate, and scale.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Engage me on a focused sprint for one discipline or combine engineering, automation,
            and search growth into a unified technical roadmap.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.index}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0D1426] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 dark:hover:border-cyan-400/50"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-sm font-semibold text-indigo-600 dark:text-cyan-400 tabular-nums">
                    {service.index}.
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200/80 dark:border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 rounded-full bg-indigo-500 dark:bg-cyan-400 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {service.outcome}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.shortTitle)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-cyan-300 hover:text-indigo-500 dark:hover:text-cyan-200 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                >
                  <span>Discuss {service.shortTitle}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
