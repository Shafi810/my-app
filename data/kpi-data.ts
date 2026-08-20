export interface KPIMetric {
  id: string;
  name: string;
  value: number;
  type: 'currency' | 'number' | 'percent';
  changePercent: number; // e.g., 12.5 for +12.5%, -3.2 for -3.2%
  trend: 'up' | 'down' | 'neutral';
}

export const KPI_DATA: KPIMetric[] = [
  {
    id: 'revenue',
    name: 'Total Revenue',
    value: 48290.5,
    type: 'currency',
    changePercent: 12.4,
    trend: 'up',
  },
  {
    id: 'users',
    name: 'Active Users',
    value: 12450,
    type: 'number',
    changePercent: 8.1,
    trend: 'up',
  },
  {
    id: 'orders',
    name: 'Orders',
    value: 1842,
    type: 'number',
    changePercent: -2.4,
    trend: 'down',
  },
  {
    id: 'conversion',
    name: 'Conversion Rate',
    value: 3.24,
    type: 'percent',
    changePercent: -0.6,
    trend: 'down',
  },
];

/**
 * Utility helper to safely format dynamic values without crash or locale errors
 */
export function formatMetricValue(value: number, type: KPIMetric['type']): string {
  if (value === undefined || value === null || isNaN(value)) {
    return '—';
  }

  try {
    switch (type) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          maximumFractionDigits: 0,
        }).format(value);

      case 'number':
        return new Intl.NumberFormat('en-US').format(value);

      case 'percent':
        return `${value.toFixed(2)}%`;

      default:
        return String(value);
    }
  } catch (error) {
    console.error('Failed to format KPI value:', error);
    return String(value);
  }
}