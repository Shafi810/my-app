import React from 'react';
import { cn } from '@/lib/utils';

export interface ToggleProps {
  /** Boolean checked state */
  checked: boolean;
  /** OnChange state handler callback */
  onChange: (checked: boolean) => void;
  /** Side label descriptor */
  label?: string;
  /** Disabled interaction flag */
  disabled?: boolean;
  className?: string;
}

/**
 * Accessible boolean switch toggle button.
 */
export function Toggle({
  checked,
  onChange,
  label,
  disabled = false,
  className,
}: ToggleProps) {
  return (
    <label
      className={cn(
        'inline-flex items-center gap-3 cursor-pointer select-none',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary/20',
          checked ? 'bg-primary' : 'bg-muted'
        )}
      >
        <span
          className={cn(
            'pointer-events-none inline-block h-5 w-5 rounded-full bg-background shadow-lg transform transition duration-200 ease-in-out',
            checked ? 'translate-x-5' : 'translate-x-0'
          )}
        />
      </button>
      {label && <span className="text-xs font-medium text-foreground">{label}</span>}
    </label>
  );
}