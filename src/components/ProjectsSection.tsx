import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Python & Algos',
  'AI & Automation',
  'Web & APIs',
  'Marketing & SEO',
];

interface ProjectsSectionProps {
  onRequestSimilar: (serviceLabel: string) => void;
}

function mapCategoryToService(category: ProjectItem['category']): string {
  switch (category) {
    case 'Python & Algos':
      return 'Python & Algo Trading';
    case 'AI & Automation':
      return 'AI Automation';
    case 'Web & APIs':
      return 'API Integrations';
    case 'Marketing & SEO':
      return 'Digital Marketing & SEO';
  }
}

export function ProjectsSection({ onRequestSimilar }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  // Close Case Study modal on Escape and lock body scroll
  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const markImageBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-[#090F1D]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
              Selected Work
            </p>
            <h2 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Featured systems engineered for reliability and commercial lift.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/90 dark:bg-slate-900/90 p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    active
                      ? 'bg-white dark:bg-indigo-600 text-slate-950 dark:text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isFeaturedWide = selectedCategory === 'All' && idx === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0D1426] transition-all duration-200 hover:border-indigo-400/60 dark:hover:border-cyan-400/50 ${
                  isFeaturedWide ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Project Visual */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className={`relative block w-full overflow-hidden bg-slate-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 ${
                    isFeaturedWide ? 'lg:col-span-7 aspect-[16/9] lg:aspect-auto' : 'aspect-[16/9]'
                  }`}
                >
                  {!brokenImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageBroken(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full min-h-[220px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-6 text-center">
                      <Layers className="h-9 w-9 text-cyan-400" aria-hidden="true" />
                      <p className="mt-3 font-display text-base font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                  />
                  <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-cyan-200 tabular-nums">
                      {project.headlineMetric}
                    </span>
                  </div>
                </button>

                {/* Project Editorial Details */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    isFeaturedWide ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    {/* Clean unboxed metadata kicker */}
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="text-indigo-600 dark:text-cyan-400">{project.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{project.client}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-cyan-300 hover:text-indigo-500 dark:hover:text-cyan-200 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Sticky Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                <span className="text-indigo-600 dark:text-cyan-400">{activeProject.category}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{activeProject.client}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="tabular-nums">{activeProject.year}</span>
              </p>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 aspect-[16/9]">
                {!brokenImages[activeProject.id] ? (
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageBroken(activeProject.id)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-6">
                    <Layers className="h-9 w-9 text-cyan-400" aria-hidden="true" />
                    <p className="mt-2 font-display text-base font-semibold text-white">
                      {activeProject.title}
                    </p>
                  </div>
                )}
              </div>

              <h3
                id="case-study-title"
                className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl"
              >
                {activeProject.title}
              </h3>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {activeProject.caseStudy.role}
                <span aria-hidden="true" className="mx-1.5">·</span>
                {activeProject.caseStudy.timeline}
              </p>

              {/* Quantified Outcomes Grid */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-200 dark:border-slate-800 py-5 sm:grid-cols-4">
                {activeProject.caseStudy.results.map((item) => (
                  <div key={item.label}>
                    <p className="font-display text-2xl font-bold text-indigo-600 dark:text-cyan-300 tabular-nums">
                      {item.metric}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Overview & Challenge */}
              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeProject.caseStudy.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                    The Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeProject.caseStudy.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                    System Architecture &amp; Execution
                  </h4>
                  <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeProject.caseStudy.architecture.map((point, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-400 mt-0.5 tabular-nums shrink-0">
                          0{index + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Technology Stack
                  </p>
                  <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {activeProject.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D1A] px-6 py-4">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  const mapped = mapCategoryToService(activeProject.category);
                  setActiveProject(null);
                  onRequestSimilar(mapped);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-indigo-500 hover:to-cyan-500 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
