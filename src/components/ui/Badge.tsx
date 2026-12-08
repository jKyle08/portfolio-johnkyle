import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'accent' | 'subtle' | 'status';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default:
    'bg-[var(--nested)] text-[var(--text-secondary)] border border-[var(--border-subtle)]',
  accent:
    'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]',
  subtle:
    'bg-[var(--elevated)]/80 text-[var(--text-secondary)] border border-transparent',
  status:
    'bg-[var(--nested)] text-[var(--text-primary)] border border-[var(--accent-border)]',
};

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium tracking-tight',
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
