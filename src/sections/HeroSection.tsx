import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { HeroStaticFallback } from '../components/three/HeroStaticFallback';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';

const HeroCanvas = lazy(() => import('../components/three/HeroCanvas'));

export function HeroSection() {
  const { prefersReducedMotion, supportsWebGL } = useDeviceCapability();
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);

  const shouldMount3D = supportsWebGL && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % PROFILE.heroTaglines.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleSceneFallback = useCallback(() => {
    setSceneReady(false);
  }, []);

  const currentTagline = PROFILE.heroTaglines[taglineIndex];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative py-14 md:py-22 lg:py-28 overflow-x-clip"
    >
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Editorial Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h1
            id="hero-heading"
            className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-bold tracking-[-0.035em] leading-[1.04] text-[var(--ink-silver-bright)]"
          >
            {PROFILE.heroHeadline}
          </h1>

          {/* Dynamic Engineering Focus Line */}
          <div className="flex flex-wrap items-center gap-2 text-lg md:text-xl font-display font-medium text-[var(--ink-silver-bright)]">
            <span className="text-[var(--ink-silver-muted)]">Building</span>
            <span className="relative inline-flex min-h-[1.5em] items-center">
              {prefersReducedMotion ? (
                <span className="text-[var(--accent-blue-bright)]">
                  {PROFILE.heroTaglines[0]}
                </span>
              ) : (
                <AnimatePresence mode="wait">
                  <m.span
                    key={currentTagline}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[var(--accent-blue-bright)]"
                  >
                    {currentTagline}
                  </m.span>
                </AnimatePresence>
              )}
            </span>
          </div>

          <p className="text-base md:text-lg text-[var(--ink-silver-mid)] leading-relaxed">
            {PROFILE.heroLead}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="#work" variant="primary" size="md">
              View My Work
              <ArrowRight className="w-4 h-4 text-[var(--accent-blue-bright)]" />
            </Button>
            <Button href="#contact" variant="secondary" size="md">
              <Mail className="w-4 h-4 text-[var(--ink-silver-mid)]" />
              Let&apos;s Discuss Your Project
            </Button>
            <a
              href="#engineering"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-[var(--ink-silver-mid)] hover:text-[var(--ink-silver-bright)] transition-colors"
            >
              <span>Explore My Developer Profile</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Grounded Identity & Availability Spec Strip */}
          <dl className="mt-4 pt-6 hairline-top grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <dt className="font-mono uppercase tracking-[0.08em] text-[var(--ink-silver-muted)]">
                Developer
              </dt>
              <dd className="mt-1 font-medium text-[var(--ink-silver-bright)]">
                {PROFILE.name} · {PROFILE.location}
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-[0.08em] text-[var(--ink-silver-muted)]">
                Availability
              </dt>
              <dd className="mt-1 font-medium text-[var(--ink-silver-bright)] inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue-bright)]"
                />
                Junior Roles &amp; Freelance
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono uppercase tracking-[0.08em] text-[var(--ink-silver-muted)]">
                Core Stack
              </dt>
              <dd className="mt-1 font-medium text-[var(--ink-silver-bright)]">
                React · TypeScript · Node.js
              </dd>
            </div>
          </dl>
        </div>

        {/* 3D Gyro-Monolith Stage with immediate static fallback & smooth WebGL crossfade */}
        <div className="lg:col-span-5">
          <div className="surface-panel relative min-h-[340px] sm:aspect-square max-w-[460px] mx-auto overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 hairline-bottom font-mono text-xs text-[var(--ink-silver-muted)] tabular-nums">
              <span>GYRO-MONOLITH // 2.0</span>
              <span className="text-[var(--accent-blue-bright)]">
                {shouldMount3D ? (sceneReady ? 'INTERACTIVE 3D' : 'CALIBRATING 3D') : 'STATIC SPEC'}
              </span>
            </div>

            <div className="relative flex-1 min-h-[260px]">
              {/* Base Static Fallback: remains at opacity-100 until the 500ms WebGL fade-in completes */}
              <div
                className={cn(
                  'absolute inset-0 z-0 pointer-events-none',
                  sceneReady && shouldMount3D ? 'opacity-0' : 'opacity-100',
                )}
              >
                <HeroStaticFallback />
              </div>

              {/* Lazy-loaded Three.js Canvas overlays & fades in after its first rendered WebGL frame */}
              {shouldMount3D && (
                <div className="absolute inset-0 z-10">
                  <Suspense fallback={null}>
                    <HeroCanvas
                      onReady={handleSceneReady}
                      onFallback={handleSceneFallback}
                    />
                  </Suspense>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 hairline-top font-mono text-xs text-[var(--ink-silver-muted)] tabular-nums">
              <span>OBSIDIAN · TITANIUM</span>
              <span>{shouldMount3D ? 'CURSOR DAMPED' : 'REDUCED MOTION'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
