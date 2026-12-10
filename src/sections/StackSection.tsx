import { SectionShell } from '../components/layout/SectionShell';
import { Tag } from '../components/ui/Tag';
import { SKILL_CATEGORIES } from '../data/skills';

export function StackSection() {
  return (
    <SectionShell
      id="stack"
      index="03"
      title="Technologies I work with"
      description="Tools and technologies applied across my frontend and full-stack projects."
    >
      <div
        data-reveal
        className="surface-panel divide-y divide-[var(--border-hairline)] overflow-hidden"
      >
        {SKILL_CATEGORIES.map((category, idx) => (
          <div
            key={category.id}
            className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center"
          >
            <div className="lg:col-span-3 flex items-baseline gap-4">
              <span className="font-mono text-xs text-[var(--accent-blue-bright)] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="text-lg font-semibold text-[var(--ink-silver-bright)]">
                {category.title}
              </h3>
            </div>

            <p className="lg:col-span-4 text-sm text-[var(--ink-silver-mid)] leading-relaxed">
              {category.summary}
            </p>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
              {category.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
