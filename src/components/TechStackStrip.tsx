import { Atom, Bot, Globe, SearchCheck, Terminal, Zap } from 'lucide-react';
import { TECH_STACK_STRIP, TechStackItem } from '../data/portfolioData';

function renderStackIcon(key: TechStackItem['key']) {
  const iconClass = 'h-4 w-4 text-indigo-600 dark:text-cyan-400 shrink-0';
  switch (key) {
    case 'python':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'react':
      return <Atom className={iconClass} aria-hidden="true" />;
    case 'fastapi':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'ai':
      return <Bot className={iconClass} aria-hidden="true" />;
    case 'api':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'seo':
      return <SearchCheck className={iconClass} aria-hidden="true" />;
  }
}

export function TechStackStrip() {
  return (
    <section
      aria-label="Core technology stack"
      className="border-b border-slate-200 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#080D1A]"
    >
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            Core Tech Stack
          </p>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:flex-1 lg:max-w-5xl">
            {TECH_STACK_STRIP.map((item) => (
              <li
                key={item.name}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-[#0D1426]/90 px-3.5 py-2.5"
              >
                {renderStackIcon(item.key)}
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                    {item.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {item.role}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
