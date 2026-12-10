import { ArrowUpRight, Mail } from 'lucide-react';
import { SectionShell } from '../components/layout/SectionShell';
import { Button } from '../components/ui/Button';
import { CopyEmailButton } from '../components/ui/CopyEmailButton';
import { GitHubIcon } from '../components/ui/GitHubIcon';
import { PROFILE } from '../data/profile';

export function ContactSection() {
  return (
    <SectionShell
      id="contact"
      index="06"
      title="Have a Project in Mind?"
      description="Whether you need a professional business website or a custom web application, let's discuss your requirements."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Primary Contact Panel */}
        <div
          data-reveal
          className="lg:col-span-7 surface-panel p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-8"
        >
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--ink-silver-muted)]">
              Direct Email
            </p>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="block font-display text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--ink-silver-bright)] hover:text-[var(--accent-blue-bright)] transition-colors break-all"
            >
              {PROFILE.contact.email}
            </a>
            <p className="text-sm text-[var(--ink-silver-mid)] leading-relaxed">
              Reach out directly for freelance website builds, custom web applications, or project
              consultations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 hairline-top">
            <Button href={PROFILE.contact.projectEnquiryHref} variant="primary" size="md">
              <Mail className="w-4 h-4 text-[var(--accent-blue-bright)]" />
              Start a Project
            </Button>

            <CopyEmailButton email={PROFILE.contact.email} />

            <Button
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="md"
            >
              <GitHubIcon className="w-4 h-4" />
              GitHub Profile
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Role & Hiring Enquiry Panel */}
        <div
          data-reveal
          className="lg:col-span-5 surface-panel p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-8 bg-[var(--bg-elevated)]/45"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent-blue-bright)]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue-bright)]"
              />
              {PROFILE.availabilityLabel}
            </div>
            <h3 className="text-xl font-semibold text-[var(--ink-silver-bright)]">
              Hiring for a junior frontend or full-stack role?
            </h3>
            <p className="text-sm text-[var(--ink-silver-mid)] leading-relaxed">
              Based in {PROFILE.location} and open to full-time junior developer opportunities as
              well as select freelance builds.
            </p>
          </div>

          <div className="pt-4 hairline-top">
            <Button
              href={PROFILE.contact.developerOpportunityHref}
              variant="secondary"
              size="md"
              className="w-full sm:w-auto"
            >
              Email me to schedule an interview
              <ArrowUpRight className="w-4 h-4 text-[var(--accent-blue-bright)]" />
            </Button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
