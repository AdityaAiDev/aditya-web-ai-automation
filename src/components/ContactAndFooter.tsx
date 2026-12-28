import { FormEvent, useEffect, useState } from 'react';
import { ArrowUp, Check, Copy, FileText, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw4V4y8fHuoE0yHH7rgloDiH7wY5T76X-Xa3BhsF-QFxHfznl_h1hFw8JD_wEPaWaDHEg/exec';

interface ContactAndFooterProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  onOpenResume: () => void;
  onNotify: (title: string, description?: string, variant?: 'success' | 'info' | 'error') => void;
}

const BUDGET_OPTIONS = [
  'Under ₹10,000 / $120',
  '₹10,000 - ₹25,000 / $120 - $300',
  '₹25,000 - ₹50,000 / $300 - $600',
  '₹50,000+ / $600+',
  "Not sure yet, let's discuss",
] as const;

const DEFAULT_BUDGET = BUDGET_OPTIONS[4];

interface SubmittedSummary {
  name: string;
  email: string;
  service: string;
  budget: string;
}

export function ContactAndFooter({
  selectedService,
  onServiceChange,
  onOpenResume,
  onNotify,
}: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState<string>(DEFAULT_BUDGET);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<SubmittedSummary | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Clear submitted notice if user picks a new service from above
  useEffect(() => {
    if (selectedService) {
      setSubmittedSummary(null);
    }
  }, [selectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      onNotify('Email copied', `${CONTACT_INFO.email} is ready to paste.`);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify('Copy unavailable', `Email address: ${CONTACT_INFO.email}`, 'info');
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Please share a few details about your goals or timeline (at least 15 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const requestBody = {
      name: trimmedName,
      email: trimmedEmail,
      service: selectedService,
      budget,
      message: trimmedMessage,
    };

    setIsSubmitting(true);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(requestBody),
      });

      const summary: SubmittedSummary = {
        name: trimmedName,
        email: trimmedEmail,
        service: selectedService,
        budget,
      };

      setSubmittedSummary(summary);
      onNotify(
        'Inquiry sent',
        `Thanks ${summary.name}, your ${summary.service} brief (Budget: ${summary.budget}) has been submitted. Aditya will follow up at ${summary.email} within 12 business hours.`
      );
      setName('');
      setEmail('');
      setBudget(DEFAULT_BUDGET);
      setMessage('');
    } catch {
      onNotify(
        'Submission failed',
        `Could not send your brief due to a network error. Please try again or email ${CONTACT_INFO.email} directly.`,
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-[#090F1D]/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Direct Reach & One-Click Email Copy */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
                  Start a Project
                </p>
                <h2 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  Tell me what you are building or automating.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Share your current stack, trading logic, API bottlenecks, or organic growth
                  targets. I review every inquiry personally and reply with concrete next steps.
                </p>

                {/* One-Click Email Copy Box */}
                <SpotlightCard
                  radius={340}
                  className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1426] p-5"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Direct email
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex min-w-0 items-center gap-2 font-mono text-sm font-medium text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors truncate"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                      <span className="truncate">{CONTACT_INFO.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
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
                </SpotlightCard>

                {/* Direct WhatsApp & Resume Buttons */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1426] px-4 py-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <MessageCircle className="h-4 w-4 text-indigo-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1426] px-4 py-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <FileText className="h-4 w-4 text-indigo-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                    <span>Download / View Resume</span>
                  </button>
                </div>
              </div>

              <div className="mt-8 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-6 text-sm text-slate-600 dark:text-slate-400">
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-200">Location:</span>{' '}
                  {CONTACT_INFO.location}
                </p>
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-200">Response time:</span>{' '}
                  {CONTACT_INFO.responseSla}
                </p>
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-200">Confidentiality:</span>{' '}
                  Mutual NDA available prior to discussing proprietary algos or IP.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Contact Form with Cursor Spotlight */}
            <div className="lg:col-span-7">
              <SpotlightCard
                radius={540}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1426] p-6 sm:p-8"
              >
                {submittedSummary ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-cyan-300">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
                      Brief sent successfully
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Thank you, {submittedSummary.name}. I have noted your inquiry and will reply
                      to <span className="font-mono text-slate-900 dark:text-white">{submittedSummary.email}</span> within
                      12 business hours with tailored next steps.
                    </p>
                    <p className="mx-auto mt-4 max-w-md border-y border-slate-200 dark:border-slate-800 py-3 text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">Focus:</span>{' '}
                      {submittedSummary.service}
                      <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                      <span className="font-semibold text-slate-900 dark:text-white">Estimated Budget:</span>{' '}
                      {submittedSummary.budget}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="mt-6 inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-400 dark:hover:border-cyan-400 transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="e.g. Priya Sharma"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-2 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                        />
                        {errors.name && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Work Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className="mt-2 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                        />
                        {errors.email && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Primary Area of Focus
                        </label>
                        <select
                          id="contact-service"
                          value={selectedService}
                          onChange={(e) => onServiceChange(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                        >
                          {SERVICES.map((service) => (
                            <option key={service.index} value={service.shortTitle}>
                              {service.title}
                            </option>
                          ))}
                          <option value="Combined Engineering + Growth Retainer">
                            Combined Engineering + Growth Retainer
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-budget"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Estimated Project Budget
                        </label>
                        <select
                          id="contact-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                        >
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Project Details &amp; Goals
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Describe your stack, desired outcome, and target timeline..."
                        aria-invalid={Boolean(errors.message)}
                        className="mt-2 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/70 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors resize-y"
                      />
                      {errors.message && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        No automated sales sequences. Direct reply from Aditya.
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:from-indigo-500 hover:to-cyan-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Project Brief</span>
                            <Send className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#070B14] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white"
            >
              Aditya<span className="text-indigo-600 dark:text-cyan-400">.</span>
            </a>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              © 2027 Aditya. Web Engineering, AI Automation, Quantitative Python &amp; Technical SEO.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#about" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Skills
            </a>
            <a href="#services" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Services
            </a>
            <a href="#projects" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Projects
            </a>
            <a href="#packages" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Packages
            </a>
            <a href="#contact" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Contact
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 text-indigo-600 dark:text-cyan-400 hover:text-indigo-500 dark:hover:text-cyan-300 transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
