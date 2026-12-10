import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

const SECTION_IDS = ['home', ...NAV_ITEMS.map((item) => item.id)];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const activeId = useActiveSection(SECTION_IDS);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#07080a]/90 backdrop-blur-md hairline-bottom">
        <div className="editorial-container flex items-center justify-between h-16 md:h-[72px] gap-4">
          {/* Monogram / Wordmark */}
          <a
            href="#home"
            className="inline-flex items-center gap-3 text-[var(--ink-silver-bright)] hover:text-white transition-colors"
            aria-label="Kavin — Home"
          >
            <span
              aria-hidden="true"
              className="grid place-items-center w-8 h-8 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-charcoal)] font-display text-sm font-bold tracking-tight"
            >
              K
            </span>
            <span className="font-display text-base font-semibold tracking-[-0.02em]">
              {PROFILE.wordmark}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'group inline-flex items-center gap-1.5 px-3 py-2 rounded-[4px] text-sm transition-colors duration-150',
                    isActive
                      ? 'text-[var(--ink-silver-bright)] bg-[var(--bg-charcoal)]'
                      : 'text-[var(--ink-silver-mid)] hover:text-[var(--ink-silver-bright)]',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-xs tabular-nums transition-colors',
                      isActive
                        ? 'text-[var(--accent-blue-bright)]'
                        : 'text-[var(--ink-silver-muted)] group-hover:text-[var(--ink-silver-mid)]',
                    )}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <span className="hidden xl:inline-flex items-center gap-2 text-xs text-[var(--ink-silver-mid)]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue-bright)]"
              />
              Open to roles &amp; freelance
            </span>

            <Button href="#contact" variant="primary" size="sm">
              Start a Project
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-blue-bright)]" />
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-charcoal)] text-[var(--ink-silver-bright)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="h-[1px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full bg-[var(--accent-blue)] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Mobile Navigation Drawer rendered outside backdrop-blur header */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-x-0 top-[65px] bottom-0 z-40 bg-[#07080a]/98 backdrop-blur-lg hairline-top overflow-y-auto"
          >
            <div className="editorial-container py-8 flex flex-col justify-between min-h-full gap-8">
              <nav aria-label="Mobile primary" className="flex flex-col divide-y divide-[var(--border-hairline)]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-4 text-lg font-display font-medium text-[var(--ink-silver-bright)] hover:text-[var(--accent-blue-bright)] transition-colors"
                    >
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          'font-mono text-xs tabular-nums',
                          isActive
                            ? 'text-[var(--accent-blue-bright)]'
                            : 'text-[var(--ink-silver-muted)]',
                        )}
                      >
                        /{item.index}
                      </span>
                    </a>
                  );
                })}
              </nav>

              <div className="pt-6 hairline-top flex flex-col gap-4">
                <p className="text-xs text-[var(--ink-silver-mid)] flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue-bright)]"
                  />
                  {PROFILE.availabilityLabel}
                </p>
                <Button
                  href="#contact"
                  variant="primary"
                  size="md"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Start a Project
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent-blue-bright)]" />
                </Button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
