'use client';

import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { KPICards } from '@/components/kpi-cards';
import { RevenueChart } from '@/components/charts/revenue-chart';
import { CategoryChart } from '@/components/charts/category-chart';
import { SegmentChart } from '@/components/charts/segment-chart';
import { TransactionsTable } from '@/components/transactions-table';

export default function DashboardPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-6 w-full max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Analytics Overview
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Monitor real-time revenue performance, active user metrics, and market breakdown.
          </p>
        </div>

        {/* Custom Theme Switcher */}
        <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              theme === 'light'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Sun className="h-4 w-4" />
            <span className="hidden md:inline">Light</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              theme === 'dark'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Moon className="h-4 w-4" />
            <span className="hidden md:inline">Dark</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('system')}
            className={`p-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              theme === 'system'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Laptop className="h-4 w-4" />
            <span className="hidden md:inline">System</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Wrapper */}
      <div className="w-full min-w-0">
        <KPICards />
      </div>

      {/* Revenue Area Chart Wrapper */}
      <div className="w-full min-w-0">
        <RevenueChart />
      </div>

      {/* Grid for Bar & Donut Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        <div className="min-w-0 w-full">
          <CategoryChart />
        </div>
        <div className="min-w-0 w-full">
          <SegmentChart />
        </div>
      </div>

      {/* Transactions Data Table */}
      <div className="w-full min-w-0">
        <TransactionsTable />
      </div>
    </div>
  );
}