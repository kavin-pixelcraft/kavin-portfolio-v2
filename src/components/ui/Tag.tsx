import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface TagProps {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export function Tag({ children, accent = false, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-[3px] font-mono text-xs leading-none tracking-[0.02em] border',
        accent
          ? 'bg-[var(--accent-blue-tint)] border-[var(--accent-blue-edge)] text-[var(--accent-blue-bright)]'
          : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--ink-silver-mid)]',
        className,
      )}
    >
      {children}
    </span>
  );
}
