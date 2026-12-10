import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSectionReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      revealItems.forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.65,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      const rules = gsap.utils.toArray<HTMLElement>('[data-rule-draw]');
      rules.forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.75,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rule,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [containerRef]);
}
