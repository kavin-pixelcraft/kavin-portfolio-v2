import { useCallback, useRef, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CaseStudyDrawer } from './components/ui/CaseStudyDrawer';
import { useSectionReveal } from './hooks/useSectionReveal';
import {
  AboutSection,
  ContactSection,
  EngineeringSection,
  HeroSection,
  ServicesSection,
  StackSection,
  WorkSection,
} from './sections';
import type { ProjectCaseStudy } from './types/portfolio';

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectCaseStudy | null>(null);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  useSectionReveal(mainRef);

  const handleOpenCaseStudy = useCallback(
    (caseStudy: ProjectCaseStudy, triggerEl: HTMLElement) => {
      setReturnFocusEl(triggerEl);
      setActiveCaseStudy(caseStudy);
    },
    [],
  );

  const handleCloseCaseStudy = useCallback(() => {
    setActiveCaseStudy(null);
  }, []);

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-obsidian)] text-[var(--ink-silver-bright)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[var(--bg-elevated)] focus:text-[var(--ink-silver-bright)] focus:border focus:border-[var(--accent-blue)]"
      >
        Skip to content
      </a>

      <Navbar />

      <main ref={mainRef} id="main-content" className="flex-1">
        <HeroSection />
        <WorkSection onOpenCaseStudy={handleOpenCaseStudy} />
        <AboutSection />
        <StackSection />
        <ServicesSection />
        <EngineeringSection />
        <ContactSection />
      </main>

      <Footer />

      <CaseStudyDrawer
        caseStudy={activeCaseStudy}
        onClose={handleCloseCaseStudy}
        returnFocusTo={returnFocusEl}
      />
    </div>
  );
}

export default App;
