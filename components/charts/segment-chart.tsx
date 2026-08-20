'use client';

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { CustomTooltip } from './custom-tooltip';
import { useTheme } from '@/components/theme-provider';

export function SegmentChart() {
  const { theme } = useTheme();

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const segmentData = [
    { name: 'New Users', value: 45, color: isDark ? '#60a5fa' : '#2563eb' },
    { name: 'Returning', value: 35, color: isDark ? '#38bdf8' : '#0284c7' },
    { name: 'Inactive', value: 20, color: isDark ? '#f43f5e' : '#e11d48' },
  ];

  return (
    <div className="p-5 rounded-xl bg-card border border-border shadow-sm space-y-4">
      <div>
        <h3 className="text-base font-semibold text-foreground">User Segments</h3>
        <p className="text-xs text-muted-foreground">Distribution by engagement level</p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={segmentData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={5}
              dataKey="value"
            >
              {segmentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip suffix="%" />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-xs text-foreground font-medium">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}