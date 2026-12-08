import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  nested?: boolean;
}

export function Card({ className, hoverable = false, nested = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[var(--border-subtle)] transition-colors duration-200',
        nested ? 'bg-[var(--nested)]' : 'bg-[var(--surface)] shadow-[var(--shadow-card)]',
        hoverable && 'hover:border-[var(--accent-border)]',
        className
      )}
      {...props}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center'
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className={cn('space-y-2', align === 'left' && 'max-w-2xl')}>
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
