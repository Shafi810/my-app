'use client';

import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { getRevenueData } from '@/data/chart-data';
import { CustomTooltip } from './custom-tooltip';
import { useTheme } from  '@/components/theme-provider';

type RangeOption = '7d' | '30d' | '90d' | '12m';

export function RevenueChart() {
  const [range, setRange] = useState<RangeOption>('12m');
  const { theme } = useTheme();

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const data = getRevenueData(range);

  // Dynamic SVG Colors matching light / dark themes
  const gridColor = isDark ? '#27272a' : '#e4e4e7';
  const textColor = isDark ? '#a1a1aa' : '#71717a';
  const primaryColor = isDark ? '#60a5fa' : '#2563eb';

  return (
    <div className="p-5 rounded-xl bg-card border border-border shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-foreground">Revenue Growth</h3>
          <p className="text-xs text-muted-foreground">Historical revenue breakdown</p>
        </div>

        <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg self-start sm:self-auto">
          {(
            [
              { label: '7D', value: '7d' },
              { label: '30D', value: '30d' },
              { label: '90D', value: '90d' },
              { label: '12M', value: '12m' },
            ] as const
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setRange(item.value)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                range === item.value
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={primaryColor} stopOpacity={0.4} />
                <stop offset="95%" stopColor={primaryColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fill: textColor, fontSize: 11 }}
              dy={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: textColor, fontSize: 11 }}
              tickFormatter={(val) => `$${val >= 1000 ? `${val / 1000}k` : val}`}
            />
            <Tooltip content={<CustomTooltip prefix="$" />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke={primaryColor}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}