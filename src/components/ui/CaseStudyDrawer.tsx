import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight, Layers, Lock, ServerCog, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { Button } from './Button';
import { GitHubIcon } from './GitHubIcon';

interface CaseStudyDrawerProps {
  caseStudy: ProjectCaseStudy | null;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

export function CaseStudyDrawer({
  caseStudy,
  onClose,
  returnFocusTo,
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!caseStudy) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      returnFocusTo?.focus();
    };
  }, [caseStudy, onClose, returnFocusTo]);

  return (
    <AnimatePresence>
      {caseStudy && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-over Panel */}
          <m.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl h-full bg-[var(--bg-charcoal)] border-l border-[var(--border-strong)] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 md:px-8 md:py-6 hairline-bottom bg-[var(--bg-obsidian)]">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-blue-bright)]">
                  Case Study · {caseStudy.subtitle}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1.5 text-xl md:text-2xl font-semibold text-[var(--ink-silver-bright)]"
                >
                  {caseStudy.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-charcoal)] text-[var(--ink-silver-mid)] hover:text-[var(--ink-silver-bright)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8 md:py-8 space-y-8">
              <section aria-labelledby="cs-architecture">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-silver-bright)]">
                  <Layers className="w-4 h-4 text-[var(--accent-blue-bright)]" aria-hidden="true" />
                  <h4 id="cs-architecture" className="text-base font-semibold">
                    Architecture
                  </h4>
                </div>
                <p className="mt-3 text-sm md:text-base text-[var(--ink-silver-mid)] leading-relaxed">
                  {caseStudy.architecture}
                </p>
              </section>

              <section aria-labelledby="cs-decisions" className="pt-6 hairline-top">
                <h4
                  id="cs-decisions"
                  className="text-base font-semibold text-[var(--ink-silver-bright)]"
                >
                  {caseStudy.decisions.heading}
                </h4>
                <ul className="mt-4 space-y-3">
                  {caseStudy.decisions.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[var(--ink-silver-mid)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[var(--accent-blue-bright)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="cs-security" className="pt-6 hairline-top">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[var(--accent-blue-bright)]" aria-hidden="true" />
                  <h4
                    id="cs-security"
                    className="text-base font-semibold text-[var(--ink-silver-bright)]"
                  >
                    {caseStudy.security.heading}
                  </h4>
                </div>
                <ul className="mt-4 space-y-3">
                  {caseStudy.security.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[var(--ink-silver-mid)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[var(--ink-silver-muted)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="cs-testing" className="pt-6 hairline-top">
                <div className="flex items-center gap-2">
                  <ServerCog
                    className="w-4 h-4 text-[var(--accent-blue-bright)]"
                    aria-hidden="true"
                  />
                  <h4
                    id="cs-testing"
                    className="text-base font-semibold text-[var(--ink-silver-bright)]"
                  >
                    {caseStudy.testingDeployment.heading}
                  </h4>
                </div>
                <ul className="mt-4 space-y-3">
                  {caseStudy.testingDeployment.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[var(--ink-silver-mid)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[var(--ink-silver-muted)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 md:px-8 md:py-5 hairline-top bg-[var(--bg-obsidian)] flex flex-wrap items-center gap-3">
              {caseStudy.liveDemoUrl && (
                <Button
                  href={caseStudy.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                >
                  Open Live Demo
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent-blue-bright)]" />
                </Button>
              )}
              <Button
                href={caseStudy.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
              >
                <GitHubIcon className="w-4 h-4 text-[var(--ink-silver-mid)]" />
                View Source on GitHub
              </Button>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
