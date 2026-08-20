import React, { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'outline';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Color theme variant */
  variant?: BadgeVariant;
  /** Optional icon prefix */
  icon?: React.ReactNode;
}

/**
 * Small indicator pill component for status tags.
 */
export function Badge({
  variant = 'default',
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  const base = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 border';

  const variants: Record<BadgeVariant, string> = {
    default: 'bg-muted text-muted-foreground border-border',
    success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    error: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    outline: 'bg-transparent text-foreground border-border',
  };

  return (
    <span className={cn(base, variants[variant], className)} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}