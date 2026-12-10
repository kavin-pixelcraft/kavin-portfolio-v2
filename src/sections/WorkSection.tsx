import { ArrowUpRight, FileCode2 } from 'lucide-react';
import { SectionShell } from '../components/layout/SectionShell';
import { Button } from '../components/ui/Button';
import { GitHubIcon } from '../components/ui/GitHubIcon';
import { Tag } from '../components/ui/Tag';
import { PROJECTS } from '../data/projects';
import type { ProjectCaseStudy } from '../types/portfolio';

interface WorkSectionProps {
  onOpenCaseStudy: (caseStudy: ProjectCaseStudy, triggerEl: HTMLElement) => void;
}

const DAIRYFLOW_SPEC_ROWS = [
  { label: 'Client', value: 'React 19 · TypeScript · Vite' },
  { label: 'API Layer', value: 'Node.js · Express · Zod' },
  { label: 'Data Integrity', value: 'Fixed-point integers & atomic tx' },
  { label: 'Security', value: 'JWT · bcrypt · AES-256-GCM · RBAC' },
  { label: 'Verification', value: '13 backend suites (61 tests)' },
  { label: 'Hosting', value: 'Vercel + Render + MongoDB Atlas' },
] as const;

export function WorkSection({ onOpenCaseStudy }: WorkSectionProps) {
  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const secondary = PROJECTS.filter((p) => p.id !== featured.id);

  return (
    <SectionShell
      id="work"
      index="01"
      title="Selected projects"
      description="A featured full-stack application alongside responsive frontend demonstrations."
    >
      <div className="space-y-10">
        {/* Featured Full-Stack Flagship Spread: DairyFlow */}
        <article
          data-reveal
          className="surface-panel overflow-hidden border-[var(--border-strong)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Narrative & Proof Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs tabular-nums">
                  <span className="inline-flex items-center gap-2 text-[var(--accent-blue-bright)]">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue-bright)]"
                    />
                    {featured.categoryLabel}
                  </span>
                  <span className="text-[var(--ink-silver-muted)]">{featured.year}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--ink-silver-bright)]">
                  {featured.title}
                </h3>

                <p className="text-sm sm:text-base text-[var(--ink-silver-mid)] leading-relaxed">
                  {featured.description}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {featured.highlights.map((item) => (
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

                <div className="flex flex-wrap gap-2 pt-2">
                  {featured.stack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>

              <div className="pt-6 hairline-top space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  {featured.caseStudy && (
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={(e) => onOpenCaseStudy(featured.caseStudy!, e.currentTarget)}
                    >
                      <FileCode2 className="w-4 h-4 text-[var(--accent-blue-bright)]" />
                      View Case Study
                    </Button>
                  )}

                  {featured.liveDemoUrl && (
                    <Button
                      href={featured.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="md"
                    >
                      Live Demo
                      <ArrowUpRight className="w-4 h-4 text-[var(--ink-silver-mid)]" />
                    </Button>
                  )}

                  <Button
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="md"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    GitHub
                  </Button>
                </div>

                <p className="font-mono text-xs text-[var(--ink-silver-muted)]">
                  {featured.footnote}
                </p>
              </div>
            </div>

            {/* Right Architectural Spec Matrix */}
            <div className="lg:col-span-5 bg-[var(--bg-obsidian)]/65 border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--ink-silver-muted)]">
                  System Specification
                </p>
                <dl className="mt-5 divide-y divide-[var(--border-hairline)]">
                  {DAIRYFLOW_SPEC_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                    >
                      <dt className="font-mono text-xs text-[var(--ink-silver-muted)] shrink-0">
                        {row.label}
                      </dt>
                      <dd className="text-sm text-[var(--ink-silver-bright)] sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="p-4 rounded-[4px] bg-[var(--bg-charcoal)] border border-[var(--border-hairline)]">
                <p className="text-xs text-[var(--ink-silver-mid)] leading-relaxed">
                  Open the <strong className="text-[var(--ink-silver-bright)]">Case Study</strong>{' '}
                  drawer to inspect fixed-point rate matrices, transaction safety, and security
                  controls.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Projects: Structured Architectural Index */}
        <div data-reveal className="surface-panel divide-y divide-[var(--border-hairline)]">
          {secondary.map((project, idx) => (
            <article
              key={project.id}
              className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start transition-colors hover:bg-[var(--bg-elevated)]/45"
            >
              {/* Meta Column */}
              <div className="lg:col-span-3 flex flex-col gap-1.5">
                <span className="font-mono text-xs text-[var(--accent-blue-bright)] tabular-nums">
                  0{idx + 2} · {project.year}
                </span>
                <span className="font-mono text-xs text-[var(--ink-silver-muted)]">
                  {project.categoryLabel}
                </span>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-6 space-y-3">
                <h3 className="text-xl font-semibold text-[var(--ink-silver-bright)]">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--ink-silver-mid)] leading-relaxed">
                  {project.description}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-silver-mid)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1 h-1 shrink-0 rounded-full bg-[var(--ink-silver-muted)]"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
                <p className="font-mono text-xs text-[var(--ink-silver-muted)] pt-1">
                  {project.footnote}
                </p>
              </div>

              {/* Verified Links */}
              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2.5">
                {project.liveDemoUrl && (
                  <Button
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                  >
                    Live Demo
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-blue-bright)]" />
                  </Button>
                )}
                <Button
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="sm"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
