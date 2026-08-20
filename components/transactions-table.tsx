'use client';

import { useState, useMemo } from 'react';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react';
import {
  TRANSACTIONS_DATA,
  Transaction,
  TransactionStatus,
} from '@/data/transactions-data';

type SortColumn = keyof Transaction;
type SortOrder = 'asc' | 'desc';

interface StatusBadgeProps {
  status: TransactionStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  switch (status) {
    case 'Completed':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 className="h-3 w-3 shrink-0" />
          Completed
        </span>
      );
    case 'Pending':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          <Clock className="h-3 w-3 shrink-0" />
          Pending
        </span>
      );
    case 'Failed':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
          <XCircle className="h-3 w-3 shrink-0" />
          Failed
        </span>
      );
    default:
      return null;
  }
}

export function TransactionsTable() {
  const [sortColumn, setSortColumn] = useState<SortColumn>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Sorting Logic
  const sortedData = useMemo(() => {
    return [...TRANSACTIONS_DATA].sort((a, b) => {
      let aVal = a[sortColumn];
      let bVal = b[sortColumn];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = (bVal as string).toLowerCase();
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [sortColumn, sortOrder]);

  // Pagination Logic
  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const handleSort = (column: SortColumn) => {
    if (sortColumn === column) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(column);
      setSortOrder('asc');
    }
  };

  const renderSortIcon = (column: SortColumn) => {
    if (sortColumn !== column) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-primary shrink-0" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-primary shrink-0" />
    );
  };

  return (
    <div className="w-full min-w-0 bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      {/* Table Title Bar */}
      <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">Recent Transactions</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Overview of customer payments and order statuses
          </p>
        </div>
      </div>

      {/* Responsive Horizontal Scroll Wrapper */}
      <div className="w-full overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-sm border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-muted-foreground text-xs uppercase tracking-wider select-none">
              <th
                scope="col"
                className="py-3 px-4 font-semibold cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center gap-1.5">
                  <span>Transaction ID</span>
                  {renderSortIcon('id')}
                </div>
              </th>

              <th
                scope="col"
                className="py-3 px-4 font-semibold cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('customer')}
              >
                <div className="flex items-center gap-1.5">
                  <span>Customer</span>
                  {renderSortIcon('customer')}
                </div>
              </th>

              <th
                scope="col"
                className="py-3 px-4 font-semibold cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-1.5">
                  <span>Date</span>
                  {renderSortIcon('date')}
                </div>
              </th>

              <th
                scope="col"
                className="py-3 px-4 font-semibold cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('amount')}
              >
                <div className="flex items-center gap-1.5">
                  <span>Amount</span>
                  {renderSortIcon('amount')}
                </div>
              </th>

              <th
                scope="col"
                className="py-3 px-4 font-semibold cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-1.5">
                  <span>Status</span>
                  {renderSortIcon('status')}
                </div>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border/60">
            {paginatedData.map((tx) => (
              <tr
                key={tx.id}
                className="hover:bg-accent/50 transition-colors group"
              >
                {/* ID */}
                <td className="py-3.5 px-4 font-mono text-xs font-medium text-foreground">
                  {tx.id}
                </td>

                {/* Customer */}
                <td className="py-3.5 px-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {tx.customer}
                    </span>
                    <span className="text-xs text-muted-foreground">{tx.email}</span>
                  </div>
                </td>

                {/* Date */}
                <td className="py-3.5 px-4 text-xs text-muted-foreground whitespace-nowrap">
                  {new Date(tx.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </td>

                {/* Amount */}
                <td className="py-3.5 px-4 font-semibold text-foreground whitespace-nowrap">
                  ${tx.amount.toFixed(2)}
                </td>

                {/* Status Badge */}
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <StatusBadge status={tx.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls Footer */}
      <div className="p-4 border-t border-border bg-card flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <div>
          Showing{' '}
          <span className="font-medium text-foreground">
            {(currentPage - 1) * pageSize + 1}
          </span>{' '}
          to{' '}
          <span className="font-medium text-foreground">
            {Math.min(currentPage * pageSize, sortedData.length)}
          </span>{' '}
          of <span className="font-medium text-foreground">{sortedData.length}</span> entries
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border bg-card text-foreground font-medium hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <span className="px-2 font-medium text-foreground">
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border bg-card text-foreground font-medium hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}