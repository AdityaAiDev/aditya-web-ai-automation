import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface PackagesSectionProps {
  onSelectPackage: (serviceMatch: string, packageName: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-[#090F1D]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
            Packages &amp; Pricing
          </p>
          <h2 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Clear fixed-scope packages built around real deliverables.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Start with a focused milestone build or customize scope around your product roadmap,
            automation queue, or trading infrastructure.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((pkg) => (
            <SpotlightCard
              key={pkg.id}
              as="article"
              radius={440}
              innerClassName="flex h-full flex-col justify-between"
              className={`rounded-2xl border p-6 sm:p-8 transition-all duration-200 ${
                pkg.highlighted
                  ? 'border-indigo-500/70 dark:border-cyan-400/60 bg-white dark:bg-[#0E172D] shadow-lg shadow-indigo-950/10 dark:shadow-cyan-950/20'
                  : 'border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0D1426] hover:border-indigo-400/50 dark:hover:border-cyan-400/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {pkg.cadence} <span aria-hidden="true">·</span> {pkg.timeline}
                  </p>
                  {pkg.tag && (
                    <span className="text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                      {pkg.tag}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                    {pkg.price}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    starting scope
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-200/80 dark:border-slate-800/80 pt-6 text-sm text-slate-700 dark:text-slate-200">
                  {pkg.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-cyan-400"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.serviceMatch, pkg.name)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:from-indigo-500 hover:to-cyan-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
