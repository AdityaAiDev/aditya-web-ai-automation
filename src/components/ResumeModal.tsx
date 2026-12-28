import { useEffect } from 'react';
import { Download, Mail, Printer, X } from 'lucide-react';
import { CONTACT_INFO, RESUME_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (title: string, description?: string) => void;
}

function buildPlainTextResume(): string {
  const lines = [
    RESUME_DATA.fullName.toUpperCase(),
    RESUME_DATA.headline,
    `Email: ${CONTACT_INFO.email}`,
    `Location: ${CONTACT_INFO.location}`,
    '',
    'PROFILE SUMMARY',
    RESUME_DATA.summary,
    '',
    'SELECTED IMPACT & SHIPPED SYSTEMS',
    ...RESUME_DATA.highlights.map((item) => `- ${item}`),
    '',
    'CORE TECHNICAL STACK',
    ...RESUME_DATA.coreSkills.map((skill) => `${skill.group}: ${skill.items}`),
    '',
    'ENGAGEMENT & AVAILABILITY',
    RESUME_DATA.engagementInfo,
  ];
  return lines.join('\n');
}

export function ResumeModal({ open, onClose, onNotify }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadText = () => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aditya_Resume_Summary.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify('Resume downloaded', 'Saved Aditya_Resume_Summary.txt to your device.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D1A] px-6 py-4">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Executive Resume Summary
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 px-3 py-1.5 text-xs font-semibold text-white hover:from-indigo-500 hover:to-cyan-500 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download (.txt)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div id="printable-resume" className="overflow-y-auto px-6 py-7 sm:px-9 sm:py-8">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <h2
              id="resume-modal-title"
              className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
            >
              {RESUME_DATA.fullName}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-indigo-600 dark:text-cyan-400">
              {RESUME_DATA.headline}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {CONTACT_INFO.email}
              </span>
              <span aria-hidden="true">·</span>
              <span>{CONTACT_INFO.location}</span>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Profile Summary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {RESUME_DATA.summary}
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Selected Impact &amp; Shipped Systems
              </h3>
              <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {RESUME_DATA.highlights.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-400 mt-0.5 tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Core Technical Stack
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {RESUME_DATA.coreSkills.map((skill) => (
                  <div
                    key={skill.group}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0D1426] p-4"
                  >
                    <p className="text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                      {skill.group}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {skill.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {RESUME_DATA.engagementInfo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
