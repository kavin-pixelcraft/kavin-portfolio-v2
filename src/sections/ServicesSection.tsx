import { ArrowRight } from 'lucide-react';
import { SectionShell } from '../components/layout/SectionShell';
import { Button } from '../components/ui/Button';
import { SERVICES } from '../data/skills';

export function ServicesSection() {
  return (
    <SectionShell
      id="services"
      index="04"
      title="How I can help your business"
      description="Practical web development services tailored for small businesses, service providers, and custom operational workflows."
    >
      <div className="space-y-8">
        <div
          data-reveal
          className="surface-panel divide-y divide-[var(--border-hairline)]"
        >
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span className="font-mono text-xs text-[var(--accent-blue-bright)] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-xl font-semibold text-[var(--ink-silver-bright)]">
                  {service.title}
                </h3>
              </div>

              <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--ink-silver-mid)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[var(--accent-blue-bright)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <p className="text-sm text-[var(--ink-silver-muted)]">
            Need a business website, product landing page, or custom web dashboard?
          </p>
          <Button href="#contact" variant="primary" size="md">
            Discuss Your Project
            <ArrowRight className="w-4 h-4 text-[var(--accent-blue-bright)]" />
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
