import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { CONTACT_INFO, PACKAGES, SERVICES } from '../data/portfolioData';

interface AssistantAction {
  label: string;
  target: 'contact' | 'projects' | 'algo-demo' | 'packages' | 'services' | 'resume';
  serviceMatch?: string;
}

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  action?: AssistantAction;
}

interface FloatingAssistantProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectService: (serviceLabel: string) => void;
  onOpenResume: () => void;
}

const QUICK_ASK_PROMPTS = [
  'What services do you offer?',
  'Tell me about your Python algos',
  'How do we start a project?',
  'What are your packages & pricing?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Hi! I am Aditya’s portfolio assistant. Ask me about his web development, Python algo systems, AI automation workflows, pricing packages, or how to start a project.',
};

function generateSmartReply(input: string): { text: string; action?: AssistantAction } {
  const q = input.toLowerCase();

  if (q.includes('algo') || q.includes('trading') || q.includes('python') || q.includes('adx') || q.includes('nifty') || q.includes('quant')) {
    return {
      text: 'Aditya builds modular Python quantitative engines with multi-filter gating (ADX >= 25 trend filters, ATR volatility gates, and Nifty + sector alignment), bias-free walk-forward backtests, and automated broker execution via IBKR, Kite Connect, or CCXT. Every algo engagement starts under a mutual NDA with 100% client IP ownership. You can test the filter comparison live in the Algo PnL Demo.',
      action: { label: 'Jump to Algo PnL Demo', target: 'algo-demo' },
    };
  }

  if (q.includes('price') || q.includes('pricing') || q.includes('package') || q.includes('cost') || q.includes('budget') || q.includes('rate')) {
    const summary = PACKAGES.map((p) => `${p.name} (${p.price}, ${p.timeline})`).join('; ');
    return {
      text: `Aditya offers three clear fixed-milestone starting packages: ${summary}. Custom retainers for combined engineering and growth are also available.`,
      action: { label: 'View Packages', target: 'packages' },
    };
  }

  if (q.includes('service') || q.includes('offer') || q.includes('do you do') || q.includes('skill') || q.includes('stack')) {
    const list = SERVICES.map((s) => s.shortTitle).join(', ');
    return {
      text: `Aditya works across six core disciplines: ${list}. His primary stack centers on Python, React, TypeScript, FastAPI, Gemini and OpenAI APIs, unified REST/webhook hubs, and Technical SEO.`,
      action: { label: 'Explore Services', target: 'services' },
    };
  }

  if (q.includes('ai') || q.includes('automation') || q.includes('content') || q.includes('llm') || q.includes('agent') || q.includes('gemini') || q.includes('openai')) {
    return {
      text: 'Aditya designs deterministic AI workflows using Python, LangGraph, Gemini/OpenAI APIs, n8n, and Make. Recent builds include an AI Content & SEO Automation Suite that increased publishing output 4.2x and lifted organic trial signups by +186% in 6 months.',
      action: {
        label: 'Inquire about AI Automation',
        target: 'contact',
        serviceMatch: 'AI Automation',
      },
    };
  }

  if (q.includes('api') || q.includes('webhook') || q.includes('stripe') || q.includes('hubspot') || q.includes('integration')) {
    return {
      text: 'Aditya specializes in fault-tolerant API middleware and event hubs. For Northstar Commerce Ops, he built a TypeScript/Redis gateway processing 1.4M+ monthly webhook events at a 99.97% delivery SLA, saving 14 hours per week of manual reconciliation.',
      action: {
        label: 'Discuss API Integrations',
        target: 'contact',
        serviceMatch: 'API Integrations',
      },
    };
  }

  if (q.includes('seo') || q.includes('marketing') || q.includes('traffic') || q.includes('growth')) {
    return {
      text: 'Aditya leads engineering-first Technical SEO: Core Web Vitals optimization, Next.js static rendering, JSON-LD schema, and programmatic landing architecture. One recent overhaul cut mobile LCP from 4.8s to 0.9s and grew non-brand organic traffic by +310% in 7 months.',
      action: {
        label: 'Discuss Technical SEO',
        target: 'contact',
        serviceMatch: 'Digital Marketing & SEO',
      },
    };
  }

  if (q.includes('resume') || q.includes('cv') || q.includes('experience') || q.includes('background')) {
    return {
      text: 'Aditya has shipped 48+ production systems across web apps, quantitative trading engines, API hubs, and SEO automation pipelines. You can inspect, print, or download his executive resume summary right here.',
      action: { label: 'Open Resume Summary', target: 'resume' },
    };
  }

  if (q.includes('start') || q.includes('hire') || q.includes('contact') || q.includes('whatsapp') || q.includes('email') || q.includes('availab') || q.includes('timeline')) {
    return {
      text: `Starting is straightforward: share your goals via the Contact form, email ${CONTACT_INFO.email}, or message on WhatsApp. Aditya replies within 12 business hours with a technical scope and open discovery slots. Most focused builds ship in 2 to 5 weeks.`,
      action: { label: 'Go to Contact Form', target: 'contact' },
    };
  }

  return {
    text: 'Aditya builds full-stack React & FastAPI web apps, Python multi-filter trading systems, unified API hubs, AI automation pipelines, and technical SEO growth engines. You can explore his featured case studies or jump straight to the contact form to discuss your exact scope.',
    action: { label: 'Explore Featured Projects', target: 'projects' },
  };
}

export function FloatingAssistant({
  onNavigateSection,
  onSelectService,
  onOpenResume,
}: FloatingAssistantProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = generateSmartReply(trimmed);
    const assistantMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply.text,
      action: reply.action,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendQuestion(input);
  };

  const handleActionClick = (action: AssistantAction) => {
    setOpen(false);
    if (action.target === 'resume') {
      onOpenResume();
      return;
    }
    if (action.target === 'contact' && action.serviceMatch) {
      onSelectService(action.serviceMatch);
      return;
    }
    onNavigateSection(action.target);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Mini Chat Window */}
      {open && (
        <div
          role="dialog"
          aria-label="Ask Aditya's AI Assistant"
          className="mb-3 flex h-[480px] max-h-[75vh] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700/90 bg-white/95 dark:bg-[#0B1222]/95 backdrop-blur-xl shadow-2xl shadow-slate-950/25 dark:shadow-black/60"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#0E1629] px-4 py-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shrink-0">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-slate-950 dark:text-white truncate">
                  Ask Aditya&apos;s AI
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  Instant answers on skills, algos &amp; scope
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setMessages([INITIAL_MESSAGE])}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-br-sm'
                      : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111A30] text-slate-800 dark:text-slate-200 rounded-bl-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.action && (
                    <button
                      type="button"
                      onClick={() => handleActionClick(msg.action!)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-cyan-300 hover:underline cursor-pointer"
                    >
                      <span>{msg.action.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={scrollEndRef} />
          </div>

          {/* Quick-Ask Buttons */}
          <div className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#090F1E] px-3.5 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_ASK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuestion(prompt)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-cyan-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] px-3.5 py-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about algos, SEO, pricing..."
              aria-label="Ask a question about Aditya"
              className="min-w-0 flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/80 px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 dark:focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:from-indigo-500 hover:to-cyan-500 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close Ask Aditya's AI chat" : "Open Ask Aditya's AI chat"}
        className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-900/30 hover:from-indigo-500 hover:to-cyan-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#070B14]"
      >
        {open ? (
          <>
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Close Assistant</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Ask Aditya&apos;s AI</span>
          </>
        )}
      </button>
    </div>
  );
}
