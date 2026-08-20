import React, { SelectHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Top label text */
  label?: string;
  /** Array of select options */
  options: SelectOption[];
  /** Error text */
  error?: string;
}

/**
 * Custom-styled native HTML select dropdown.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5 w-full">
        {label && <label className="text-xs font-semibold text-foreground">{label}</label>}
        <select
          ref={ref}
          className={cn(
            'w-full px-3 py-2 bg-background border border-border text-foreground text-sm rounded-lg transition-all',
            'focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20',
            className
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-[11px] text-rose-500 font-medium">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';