'use client';

import { MOCK_CUSTOMERS } from '@/data/dashboard-data';
import { Mail, UserCheck } from 'lucide-react';

export default function CustomersPage() {
  return (
    <div className="space-y-6 w-full min-w-0">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Customers</h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
          View customer purchase history, activity, and contact details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_CUSTOMERS.map((customer) => (
          <div key={customer.id} className="p-5 rounded-xl bg-card border border-border shadow-sm flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                  {customer.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{customer.name}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Mail className="h-3 w-3" />
                    {customer.email}
                  </p>
                </div>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-medium rounded-full ${
                customer.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-muted text-muted-foreground'
              }`}>
                {customer.status}
              </span>
            </div>

            <div className="mt-4 pt-4 border-t border-border grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground block">Total Spent</span>
                <span className="font-semibold text-foreground">${customer.totalSpent.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-muted-foreground block">Orders</span>
                <span className="font-semibold text-foreground">{customer.ordersCount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}