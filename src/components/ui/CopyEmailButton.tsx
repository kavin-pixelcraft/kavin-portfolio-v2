import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from './Button';

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <Button
      type="button"
      variant="secondary"
      size="md"
      onClick={handleCopy}
      className={cn(
        copied && 'border-[var(--accent-blue-edge)] text-[var(--ink-silver-bright)]',
        className,
      )}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-[var(--accent-blue-bright)]" aria-hidden="true" />
          <span>Email Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-[var(--ink-silver-mid)]" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </Button>
  );
}
