'use client';

import { RevenueChart } from '@/components/charts/revenue-chart';
import { CategoryChart } from '@/components/charts/category-chart';
import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 w-full min-w-0">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Analytics</h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
          Deep dive into conversion rates, user growth, and sales distribution.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Revenue', value: '$84,230', icon: DollarSign, change: '+12.5%' },
          { title: 'Conversions', value: '3.24%', icon: TrendingUp, change: '+0.8%' },
          { title: 'Active Sessions', value: '14,290', icon: Users, change: '+18.2%' },
          { title: 'Avg Order Value', value: '$112.50', icon: ShoppingCart, change: '-1.4%' },
        ].map((item, i) => (
          <div key={i} className="p-4 rounded-xl bg-card border border-border shadow-sm">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-medium uppercase tracking-wider">{item.title}</span>
              <item.icon className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-foreground">{item.value}</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {item.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Charts */}
      <div className="w-full min-w-0">
        <RevenueChart />
      </div>

      <div className="w-full min-w-0">
        <CategoryChart />
      </div>
    </div>
  );
}