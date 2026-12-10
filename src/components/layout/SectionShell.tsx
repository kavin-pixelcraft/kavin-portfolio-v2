import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface SectionShellProps {
  id: string;
  index?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  withTopRule?: boolean;
}

export function SectionShell({
  id,
  index,
  title,
  description,
  children,
  className,
  withTopRule = true,
}: SectionShellProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        'py-20 md:py-28 scroll-mt-20',
        withTopRule && 'hairline-top',
        className,
      )}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 md:mb-16">
          {index && (
            <div className="lg:col-span-2 flex items-start pt-1.5">
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--ink-silver-muted)] tabular-nums">
                /{index}
              </span>
            </div>
          )}

          <div className={cn(index ? 'lg:col-span-10' : 'lg:col-span-12')}>
            <h2
              id={headingId}
              className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold text-[var(--ink-silver-bright)]"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-4 text-base md:text-lg text-[var(--ink-silver-mid)] leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}
