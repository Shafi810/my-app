// components/charts/custom-tooltip.tsx
'use client';

import { TooltipProps } from 'recharts';

interface CustomTooltipProps extends TooltipProps<number, string> {
  prefix?: string;
  suffix?: string;
}

export function CustomTooltip({ active, payload, label, prefix = '', suffix = '' }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-popover p-3 shadow-md text-popover-foreground text-xs">
        <p className="font-medium text-muted-foreground mb-1">{label}</p>
        <p className="font-bold text-sm text-foreground">
          {prefix}
          {payload[0].value?.toLocaleString()}
          {suffix}
        </p>
      </div>
    );
  }

  return null;
}