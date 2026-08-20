'use client';

import { FileText, Download, Calendar } from 'lucide-react';
import { useToast } from '@/components/ui/toast';

export default function ReportsPage() {
  const { showToast } = useToast();

  const reports = [
    { title: 'Monthly Sales Report', desc: 'Detailed breakdown of monthly revenue, taxes, and refunds.', date: 'Aug 2026' },
    { title: 'Customer Cohort Analysis', desc: 'Retention metrics and user acquisition channels.', date: 'Q2 2026' },
    { title: 'Inventory & Order Audit', desc: 'Stock movement, fulfillment velocity, and returned items.', date: 'Jul 2026' },
    { title: 'Tax & Compliance Export', desc: 'Aggregated tax collections categorized by region.', date: 'YTD 2026' },
  ];

  return (
    <div className="space-y-6 w-full min-w-0">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Reports</h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
          Generate, schedule, and export business performance documents.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report, idx) => (
          <div key={idx} className="p-5 rounded-xl bg-card border border-border shadow-sm flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {report.date}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-foreground">{report.title}</h3>
              <p className="text-xs text-muted-foreground">{report.desc}</p>
            </div>

            <div className="mt-5 pt-3 border-t border-border flex justify-end">
              <button
                type="button"
                onClick={() => showToast(`Downloading ${report.title}...`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-accent text-foreground text-xs font-medium transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}