import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CalendarCheck, Check, Copy, FileText, MessageCircle, Play, RotateCcw } from 'lucide-react';
import { CODE_TABS, CONTACT_INFO, HERO_ROLES } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onStartConversation: () => void;
  onOpenResume: () => void;
  onNotify: (title: string, description?: string) => void;
}

const KEYWORDS = new Set([
  'from',
  'import',
  'class',
  'def',
  'return',
  'if',
  'async',
  'await',
  'for',
  'in',
  'const',
  'export',
  'function',
  'all',
  'self',
]);

function renderHighlightedLine(line: string) {
  const tokenRegex =
    /("[^"]*"|'[^']*'|#.*$|\b(?:from|import|class|def|return|if|async|await|for|in|const|export|function|all|self)\b|\b\d+(?:[._]\d+)*\b)/gm;
  const parts: Array<{ text: string; type: 'plain' | 'keyword' | 'string' | 'number' | 'comment' }> = [];
  let lastIndex = 0;

  for (const match of line.matchAll(tokenRegex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      parts.push({ text: line.slice(lastIndex, idx), type: 'plain' });
    }
    const token = match[0];
    if (token.startsWith('#')) {
      parts.push({ text: token, type: 'comment' });
    } else if (token.startsWith('"') || token.startsWith("'")) {
      parts.push({ text: token, type: 'string' });
    } else if (KEYWORDS.has(token)) {
      parts.push({ text: token, type: 'keyword' });
    } else {
      parts.push({ text: token, type: 'number' });
    }
    lastIndex = idx + token.length;
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex), type: 'plain' });
  }

  return parts.map((part, idx) => {
    switch (part.type) {
      case 'keyword':
        return (
          <span key={idx} className="text-indigo-400">
            {part.text}
          </span>
        );
      case 'string':
        return (
          <span key={idx} className="text-cyan-300">
            {part.text}
          </span>
        );
      case 'number':
        return (
          <span key={idx} className="text-amber-300">
            {part.text}
          </span>
        );
      case 'comment':
        return (
          <span key={idx} className="text-slate-500">
            {part.text}
          </span>
        );
      default:
        return (
          <span key={idx} className="text-slate-200">
            {part.text}
          </span>
        );
    }
  });
}

export function HeroSection({
  onExploreProjects,
  onStartConversation,
  onOpenResume,
  onNotify,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(HERO_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const [activeTabId, setActiveTabId] = useState(CODE_TABS[0].id);
  const [copiedTabId, setCopiedTabId] = useState<string | null>(null);
  const [runState, setRunState] = useState<'idle' | 'running' | 'done'>('done');

  const activeTab = useMemo(
    () => CODE_TABS.find((tab) => tab.id === activeTabId) ?? CODE_TABS[0],
    [activeTabId]
  );

  // Accessible typewriter effect that respects prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const interval = window.setInterval(() => {
        setRoleIndex((prev) => {
          const next = (prev + 1) % HERO_ROLES.length;
          setDisplayedText(HERO_ROLES[next]);
          return next;
        });
      }, 3200);
      return () => window.clearInterval(interval);
    }

    const fullRole = HERO_ROLES[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText === fullRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    } else {
      const delta = isDeleting ? 34 : 58;
      timeoutId = window.setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? fullRole.slice(0, prev.length - 1) : fullRole.slice(0, prev.length + 1)
        );
      }, delta);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  const handleSelectTab = (tabId: string) => {
    setActiveTabId(tabId);
    setRunState('done');
  };

  const handleRunPreview = () => {
    setRunState('running');
    window.setTimeout(() => {
      setRunState('done');
    }, 380);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopiedTabId(activeTab.id);
      onNotify(`Copied ${activeTab.filename}`, 'Snippet copied to your clipboard.');
      window.setTimeout(() => setCopiedTabId(null), 1800);
    } catch {
      onNotify('Copy unavailable', 'Clipboard access was blocked by your browser.');
    }
  };

  const codeLines = activeTab.code.split('\n');

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24"
    >
      {/* Subtle architectural indigo/cyan ambient gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-[460px] max-w-6xl bg-gradient-to-br from-indigo-500/14 via-cyan-500/8 to-transparent blur-3xl dark:from-indigo-500/18 dark:via-cyan-500/10"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Narrative & Primary Actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Clean unboxed availability kicker */}
              <div className="inline-flex items-center gap-2 text-sm font-medium text-indigo-700 dark:text-cyan-300">
                <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.availability}</span>
              </div>

              <h1 className="mt-6 text-balance font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Engineering web platforms, AI automation, and{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 dark:from-indigo-400 dark:via-sky-300 dark:to-cyan-300 bg-clip-text text-transparent">
                  systematic growth.
                </span>
              </h1>

              {/* Animated typing roles */}
              <div className="mt-5 flex items-baseline gap-2.5 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200 min-h-[2rem]">
                <span className="text-slate-500 dark:text-slate-400">Aditya ·</span>
                <span
                  aria-live="polite"
                  className="font-display font-semibold text-slate-950 dark:text-white"
                >
                  {displayedText}
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-indigo-500 dark:bg-cyan-400 animate-cursor"
                  />
                </span>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                I partner with founders, trading desks, and growth teams to ship full-stack web
                products, multi-filter Python trading engines, resilient API hubs, and AI-driven
                SEO content engines built to compound measurable revenue.
              </p>

              {/* Action Buttons: 1 primary CTA + 1 secondary action */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:from-indigo-500 hover:to-cyan-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#070B14] cursor-pointer"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onStartConversation}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-400 dark:hover:border-cyan-400/60 hover:text-indigo-700 dark:hover:text-cyan-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                >
                  Start a Conversation
                </button>
              </div>

              {/* Direct Quick Links: Resume & WhatsApp */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                >
                  <FileText className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                  <span>Download / View Resume</span>
                </button>

                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Clean unboxed discipline summary */}
            <div className="mt-10 border-t border-slate-200 dark:border-slate-800/80 pt-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Core stack &amp; focus areas
              </p>
              <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                React &amp; TypeScript <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                Python &amp; Quantitative Algos <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                AI Agents &amp; Automation <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                Unified APIs <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                Technical SEO
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Python / AI Stack Code Card */}
          <div className="lg:col-span-6 flex">
            <div className="flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] text-slate-100 shadow-2xl shadow-indigo-950/20">
              {/* Top Interactive File Tabs & Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-[#0E1629] px-4 py-3">
                <div
                  role="tablist"
                  aria-label="Interactive code samples"
                  className="flex items-center gap-1 overflow-x-auto"
                >
                  {CODE_TABS.map((tab) => {
                    const isSelected = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectTab(tab.id)}
                        className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isSelected
                            ? 'bg-indigo-500/20 text-cyan-300 font-medium'
                            : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                        }`}
                      >
                        {tab.filename}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label={`Copy ${activeTab.filename}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-400/50 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {copiedTabId === activeTab.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Subtitle & Language */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-800/60 px-5 py-2.5 text-xs text-slate-400">
                <span className="truncate">{activeTab.summary}</span>
                <span className="font-mono text-indigo-300 shrink-0">{activeTab.language}</span>
              </div>

              {/* Code Viewport */}
              <div className="flex-1 overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-6">
                <pre className="m-0">
                  <code>
                    {codeLines.map((line, i) => (
                      <div key={i} className="flex gap-4 hover:bg-slate-800/35 px-1 rounded">
                        <span
                          aria-hidden="true"
                          className="w-5 select-none text-right text-slate-600 tabular-nums shrink-0"
                        >
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>

              {/* Interactive Execution Output Bar */}
              <div className="border-t border-slate-800/90 bg-[#080D1A] px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-400">
                    Simulated Output Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleRunPreview}
                    disabled={runState === 'running'}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/20 border border-indigo-400/30 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-indigo-500/30 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {runState === 'running' ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        <span>Running...</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{activeTab.runLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  aria-live="polite"
                  className="mt-3 space-y-1 font-mono text-[11.5px] leading-5 text-slate-300"
                >
                  {runState === 'running' ? (
                    <p className="text-indigo-300">Evaluating pipeline steps...</p>
                  ) : (
                    activeTab.outputLines.map((line, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === activeTab.outputLines.length - 1
                            ? 'text-cyan-300 font-medium'
                            : 'text-slate-300'
                        }
                      >
                        {line}
                      </p>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
