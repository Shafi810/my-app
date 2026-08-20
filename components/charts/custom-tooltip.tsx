'use client';

export interface CustomTooltipItem {
  name?: string | number;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
  payload?: Record<string, unknown>;
}

export interface CustomTooltipProps {
  active?: boolean;
  payload?: CustomTooltipItem[];
  label?: string | number;
  prefix?: string;
  suffix?: string;
}

export function CustomTooltip({
  active,
  payload,
  label,
  prefix = '',
  suffix = '',
}: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const rawValue = payload[0]?.value;
    const formattedValue =
      typeof rawValue === 'number'
        ? rawValue.toLocaleString()
        : rawValue ?? '';

    return (
      <div className="rounded-lg border border-border bg-popover p-3 shadow-md text-popover-foreground text-xs">
        <p className="font-medium text-muted-foreground mb-1">{label}</p>
        <p className="font-bold text-sm text-foreground">
          {prefix}
          {formattedValue}
          {suffix}
        </p>
      </div>
    );
  }

  return null;
}