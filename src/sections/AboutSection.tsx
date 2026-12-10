import { ArrowRight } from 'lucide-react';
import { SectionShell } from '../components/layout/SectionShell';
import { Button } from '../components/ui/Button';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <SectionShell id="about" index="02" title={PROFILE.aboutHeading}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Architectural Portrait Frame */}
        <div data-reveal className="lg:col-span-4">
          <figure className="surface-panel overflow-hidden max-w-[360px]">
            <div className="aspect-square bg-[var(--bg-elevated)] overflow-hidden">
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.portraitAlt}
                width={520}
                height={520}
                loading="lazy"
                className="w-full h-full object-cover block"
              />
            </div>
            <figcaption className="px-4 py-3 hairline-top flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 text-[var(--ink-silver-bright)]">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue-bright)]"
                />
                Open to roles &amp; projects
              </span>
              <span className="font-mono text-xs text-[var(--ink-silver-muted)]">
                {PROFILE.location}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Narrative + Verified Developer Spec Table */}
        <div data-reveal className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base text-[var(--ink-silver-mid)] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="surface-panel grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-[var(--border-hairline)]">
            {PROFILE.facts.map((fact, idx) => (
              <div
                key={fact.label}
                className={[
                  'px-5 py-4 flex flex-col gap-1',
                  idx >= 2 && 'sm:border-t sm:border-[var(--border-hairline)]',
                  idx % 2 === 1 && 'sm:border-l sm:border-[var(--border-hairline)]',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-silver-muted)]">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-[var(--ink-silver-bright)]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div>
            <Button href="#contact" variant="primary" size="md">
              Get in touch
              <ArrowRight className="w-4 h-4 text-[var(--accent-blue-bright)]" />
            </Button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
