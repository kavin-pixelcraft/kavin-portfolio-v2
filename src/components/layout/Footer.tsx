import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="hairline-top bg-[var(--bg-obsidian)] py-10">
      <div className="editorial-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <a
            href="#home"
            className="font-display text-sm font-semibold tracking-[-0.02em] text-[var(--ink-silver-bright)]"
          >
            {PROFILE.wordmark}
          </a>
          <span className="text-xs text-[var(--ink-silver-muted)]">
            &copy; 2026 {PROFILE.name}. Built with React, TypeScript &amp; Three.js.
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs text-[var(--ink-silver-mid)]">
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--ink-silver-bright)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="hover:text-[var(--ink-silver-bright)] transition-colors"
          >
            Email
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[var(--ink-silver-bright)] hover:text-[var(--accent-blue-bright)] transition-colors"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
