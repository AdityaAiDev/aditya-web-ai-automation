import { useMemo, useState } from 'react';
import { SKILLS, SkillCategory } from '../data/portfolioData';

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Web & APIs',
  'Python & Algos',
  'AI & Automation',
  'Marketing & SEO',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<SkillCategory, number> = {
      All: SKILLS.length,
      'Web & APIs': 0,
      'Python & Algos': 0,
      'AI & Automation': 0,
      'Marketing & SEO': 0,
    };
    SKILLS.forEach((s) => {
      counts[s.category] += 1;
    });
    return counts;
  }, []);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-[#090F1D]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
              Technical Capabilities
            </p>
            <h2 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Full-stack engineering depth paired with quantitative and growth rigor.
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/90 dark:bg-slate-900/90 p-1.5"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    active
                      ? 'bg-white dark:bg-indigo-600 text-slate-950 dark:text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-indigo-600 dark:text-indigo-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid with Gradient Progress Bars */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredSkills.map((skill) => (
            <article
              key={skill.name}
              className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0D1426] p-6 transition-colors duration-150 hover:border-indigo-400/50 dark:hover:border-cyan-400/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-indigo-600 dark:text-cyan-400">
                    {skill.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-950 dark:text-white">
                    {skill.name}
                  </h3>
                </div>
                <span className="font-mono text-sm font-semibold text-slate-900 dark:text-cyan-300 tabular-nums shrink-0">
                  {skill.proficiency}%
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {skill.detail}
              </p>

              {/* Accessible Progress Bar */}
              <div
                role="progressbar"
                aria-label={`${skill.name} proficiency`}
                aria-valuenow={skill.proficiency}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800"
              >
                <div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-400 transition-transform duration-500 ease-out"
                  style={{ transform: `scaleX(${skill.proficiency / 100})` }}
                />
              </div>

              {/* Clean unboxed tools metadata */}
              <p className="mt-3.5 text-xs text-slate-500 dark:text-slate-400">
                {skill.tools.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
