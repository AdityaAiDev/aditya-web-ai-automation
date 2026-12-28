import { useEffect, useRef, useState } from 'react';
import { Code2 } from 'lucide-react';
import { CONTACT_INFO, MARQUEE_ITEMS, STATS, StatItem } from '../data/portfolioData';

function AnimatedStat({ stat, active }: { stat: StatItem; active: boolean }) {
  const [displayValue, setDisplayValue] = useState(stat.value);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(stat.value);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(stat.value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, stat.value]);

  const formatted =
    stat.decimals !== undefined
      ? displayValue.toFixed(stat.decimals)
      : Math.round(displayValue).toString();

  return (
    <div className="py-2">
      <div className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl tabular-nums">
        <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-300 dark:to-cyan-300 bg-clip-text text-transparent">
          {stat.prefix ?? ''}
          {formatted}
          {stat.suffix}
        </span>
      </div>
      <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
        {stat.label}
      </p>
      <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {stat.context}
      </p>
    </div>
  );
}

const PRINCIPLES = [
  {
    index: '01',
    title: 'Systems over one-off scripts',
    body: 'Every web app, trading engine, or automation pipeline is architected with observability, retries, and clean typing so it survives real-world scale.',
  },
  {
    index: '02',
    title: 'Engineering meets acquisition',
    body: 'Building software without distribution leaves value on the table. I connect technical SEO, server-side analytics, and AI editorial systems directly into the stack.',
  },
  {
    index: '03',
    title: 'Measurable outcomes first',
    body: 'Whether cutting drawdown on an algo strategy or lifting organic signups, every sprint ties back to an explicit metric agreed upon upfront.',
  },
];

export function StatsAndAbout() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Full-width 4-Column Stats Counter Strip */}
      <section aria-label="Key career metrics" className="border-y border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-[#0B1120]/70">
        <div ref={statsRef} className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200 dark:lg:divide-slate-800/80">
            {STATS.map((stat, idx) => (
              <div key={stat.label} className={idx > 0 ? 'lg:pl-8' : ''}>
                <AnimatedStat stat={stat} active={statsVisible} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-slate-200/70 dark:border-slate-800/60 bg-slate-100/60 dark:bg-[#080D18] py-3"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="text-indigo-500/60 dark:text-cyan-400/50">·</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Editorial Workspace Visual */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[320px]">
                {!imageError ? (
                  <img
                    src={`${import.meta.env.BASE_URL}src/assets/images/about_aditya_studio_1797161291675.jpg`}
                    alt="Aditya's minimalist dark slate software engineering workstation with directional lighting"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-8 text-center">
                    <Code2 className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold text-white">
                      Aditya Studio
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Engineering · Quant · AI Automation
                    </p>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-6">
                  <p className="text-xs font-medium text-cyan-300">Based in {CONTACT_INFO.location}</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Bridging full-stack architecture, quantitative Python, and search-driven growth.
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Bio & Engineering Principles */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
                  About Aditya
                </p>
                <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  One builder across product engineering, automation, and measurable growth.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Most teams split their roadmap across separate web agencies, automation
                  freelancers, quant developers, and SEO consultants, losing momentum in the handoffs.
                  I work directly across those boundaries to architect cohesive systems where your
                  web platform, API integrations, AI workflows, and organic growth engine reinforce
                  each other.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Whether I am coding a multi-filter algorithmic strategy in Python, replacing
                  fragile webhooks with a fault-tolerant TypeScript hub, or building an AI-assisted
                  editorial pipeline that ranks, my focus stays on clean engineering and compounding
                  business leverage.
                </p>
              </div>

              <div className="mt-9 grid grid-cols-1 gap-6 border-t border-slate-200 dark:border-slate-800/80 pt-8 sm:grid-cols-3">
                {PRINCIPLES.map((principle) => (
                  <div key={principle.index}>
                    <p className="font-mono text-xs font-medium text-indigo-600 dark:text-cyan-400 tabular-nums">
                      {principle.index}.
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-slate-950 dark:text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {principle.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
