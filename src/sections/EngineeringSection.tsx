import { SectionShell } from '../components/layout/SectionShell';
import { ENGINEERING_PRINCIPLES } from '../data/skills';

export function EngineeringSection() {
  return (
    <SectionShell
      id="engineering"
      index="05"
      title="Why work with me"
      description="Practical engineering habits demonstrated across deployed frontend and full-stack work."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="surface-panel p-6 space-y-3">
            <h3 className="text-base font-semibold text-[var(--ink-silver-bright)]">
              Engineering Discipline
            </h3>
            <p className="text-sm text-[var(--ink-silver-mid)] leading-relaxed">
              Every project is structured for maintainability, clear data integrity, responsive
              layouts, and verifiable automated checks before deployment.
            </p>
          </div>
        </div>

        <div
          data-reveal
          className="lg:col-span-8 surface-panel divide-y divide-[var(--border-hairline)]"
        >
          {ENGINEERING_PRINCIPLES.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:px-8 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
            >
              <div className="sm:col-span-5 flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--accent-blue-bright)] tabular-nums shrink-0">
                  {item.index}
                </span>
                <h3 className="text-base font-semibold text-[var(--ink-silver-bright)]">
                  {item.title}
                </h3>
              </div>

              <p className="sm:col-span-7 text-sm text-[var(--ink-silver-mid)] leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
