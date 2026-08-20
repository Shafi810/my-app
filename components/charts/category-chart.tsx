'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { CATEGORY_DATA } from '@/data/chart-data';
import { CustomTooltip } from './custom-tooltip';
import { useTheme } from '@/components/theme-provider';

export function CategoryChart() {
  const { theme } = useTheme();

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const gridColor = isDark ? '#27272a' : '#e4e4e7';
  const textColor = isDark ? '#a1a1aa' : '#71717a';
  const barColor = isDark ? '#60a5fa' : '#2563eb';

  return (
    <div className="p-5 rounded-xl bg-card border border-border shadow-sm space-y-4">
      <div>
        <h3 className="text-base font-semibold text-foreground">Orders by Category</h3>
        <p className="text-xs text-muted-foreground">Product demand breakdown</p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={CATEGORY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis
              dataKey="category"
              tickLine={false}
              axisLine={false}
              tick={{ fill: textColor, fontSize: 11 }}
              dy={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: textColor, fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip suffix=" orders" />} />
            <Bar dataKey="orders" fill={barColor} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}