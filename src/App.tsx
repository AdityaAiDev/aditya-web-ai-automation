import { useCallback, useEffect, useState } from 'react';
import { AlgoPnlDemo } from './components/AlgoPnlDemo';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FloatingAssistant } from './components/FloatingAssistant';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { ProcessTestimonialsFaq } from './components/ProcessTestimonialsFaq';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { StatsAndAbout } from './components/StatsAndAbout';
import { TechStackStrip } from './components/TechStackStrip';
import { ToastContainer, ToastMessage } from './components/ToastContainer';
import { SERVICES } from './data/portfolioData';

const THEME_STORAGE_KEY = 'aditya-portfolio-theme';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Fallback to dark theme
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].shortTitle);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write restrictions
    }
  }, [theme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (title: string, description?: string, variant: 'success' | 'info' | 'error' = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, variant }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      notify(
        next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled',
        'Theme preference saved for your next visit.',
        'info'
      );
      return next;
    });
  }, [notify]);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectServiceAndScroll = useCallback(
    (serviceLabel: string, sourceLabel?: string) => {
      setSelectedService(serviceLabel);
      scrollToSection('contact');
      notify(
        sourceLabel ? `${sourceLabel} selected` : 'Service pre-selected',
        `Inquiry form set to ${serviceLabel}.`,
        'info'
      );
    },
    [notify, scrollToSection]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onHireClick={() => scrollToSection('contact')}
      />

      <main>
        <HeroSection
          onExploreProjects={() => scrollToSection('projects')}
          onStartConversation={() => scrollToSection('contact')}
          onOpenResume={() => setResumeOpen(true)}
          onNotify={(title, desc) => notify(title, desc, 'success')}
        />

        <StatsAndAbout />

        <TechStackStrip />

        <SkillsSection />

        <ServicesSection onSelectService={(service) => handleSelectServiceAndScroll(service)} />

        <ProjectsSection onRequestSimilar={(service) => handleSelectServiceAndScroll(service)} />

        <AlgoPnlDemo
          onBuildAlgoClick={() =>
            handleSelectServiceAndScroll('Python & Algo Trading', 'Custom Algo Strategy')
          }
        />

        <PackagesSection
          onSelectPackage={(serviceMatch, pkgName) =>
            handleSelectServiceAndScroll(serviceMatch, pkgName)
          }
        />

        <ProcessTestimonialsFaq />

        <ContactAndFooter
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          onOpenResume={() => setResumeOpen(true)}
          onNotify={notify}
        />
      </main>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onNotify={(title, desc) => notify(title, desc, 'success')}
      />

      <FloatingAssistant
        onNavigateSection={scrollToSection}
        onSelectService={(service) => handleSelectServiceAndScroll(service)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
