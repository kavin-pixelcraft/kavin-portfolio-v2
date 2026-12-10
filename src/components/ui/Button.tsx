import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ActionButtonProps | AnchorButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0f172a] text-[var(--ink-silver-bright)] border border-[var(--accent-blue-edge)] hover:border-[var(--accent-blue-bright)] hover:bg-[#131f38]',
  secondary:
    'bg-[var(--bg-charcoal)] text-[var(--ink-silver-bright)] border border-[var(--border-strong)] hover:border-[var(--ink-silver-mid)] hover:bg-[var(--bg-elevated)]',
  ghost:
    'bg-transparent text-[var(--ink-silver-mid)] border border-transparent hover:text-[var(--ink-silver-bright)] hover:border-[var(--border-hairline)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs tracking-[0.02em]',
  md: 'min-h-[44px] px-5 py-2.5 text-sm tracking-[0.01em]',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props;

  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-[4px] font-medium transition-colors duration-200 cursor-pointer select-none whitespace-nowrap',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  if (typeof props.href === 'string') {
    const anchorProps = { ...(rest as AnchorHTMLAttributes<HTMLAnchorElement>) };
    delete anchorProps.href;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={(rest as ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
