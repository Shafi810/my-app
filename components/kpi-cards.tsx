'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { KPI_DATA, KPIMetric, formatMetricValue } from '@/data/kpi-data';

interface KPICardsProps {
  metrics?: KPIMetric[];
}

export function KPICards({ metrics = KPI_DATA }: KPICardsProps) {
  if (!metrics || metrics.length === 0) {
    return (
      <div className="p-4 text-center border border-border rounded-xl text-muted-foreground text-sm">
        No KPI data available.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {metrics.map((item) => {
        const formattedValue = formatMetricValue(item.value, item.type);
        const isPositive = item.changePercent > 0;
        const isNegative = item.changePercent < 0;

        return (
          <div
            key={item.id}
            className="group relative p-[3px] rounded-2xl overflow-visible transition-all duration-300 hover:scale-[1.02]"
          >
            {/* 1. Expanded Rotating Gradient Outer Border (3px) */}
            <div
              className="absolute inset-0 rounded-2xl animate-rotate-border opacity-85 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'conic-gradient(from var(--border-angle), #3b82f6 0%, #8b5cf6 25%, #ec4899 50%, #06b6d4 75%, #3b82f6 100%)',
              }}
            />

            {/* 2. Expanded Intense Ambient Glow Effect (blur-xl) */}
            <div
              className="absolute -inset-1.5 rounded-2xl animate-rotate-border blur-xl opacity-40 group-hover:opacity-85 transition-opacity duration-300 -z-10"
              style={{
                background:
                  'conic-gradient(from var(--border-angle), #3b82f6 0%, #8b5cf6 25%, #ec4899 50%, #06b6d4 75%, #3b82f6 100%)',
              }}
            />

            {/* 3. Inner Card Surface Overlay */}
            <div className="relative h-full w-full p-4 sm:p-5 rounded-[13px] bg-card/95 backdrop-blur-md border border-border/30 shadow-md flex flex-col justify-between min-w-0 z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider truncate">
                  {item.name}
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2 flex-wrap">
                <span className="text-xl sm:text-2xl font-bold text-foreground tracking-tight truncate">
                  {formattedValue}
                </span>

                <div
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 ${
                    isPositive
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : isNegative
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : isNegative ? (
                    <TrendingDown className="h-3.5 w-3.5" />
                  ) : (
                    <Minus className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {isPositive ? '+' : ''}
                    {item.changePercent.toFixed(1)}%
                  </span>
                </div>
              </div>

              <span className="text-[11px] text-muted-foreground mt-2 block">
                vs last period
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}