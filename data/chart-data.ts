export interface TimeRangePoint {
  date: string;
  revenue: number;
}

export interface CategoryData {
  category: string;
  orders: number;
}

export interface SegmentData {
  name: string;
  value: number;
  color: string;
}

// Generate dynamic data for time ranges
export function getRevenueData(range: '7d' | '30d' | '90d' | '12m'): TimeRangePoint[] {
  switch (range) {
    case '7d':
      return [
        { date: 'Mon', revenue: 2100 },
        { date: 'Tue', revenue: 3400 },
        { date: 'Wed', revenue: 2800 },
        { date: 'Thu', revenue: 4200 },
        { date: 'Fri', revenue: 3900 },
        { date: 'Sat', revenue: 5100 },
        { date: 'Sun', revenue: 4800 },
      ];
    case '30d':
      return [
        { date: 'Week 1', revenue: 14200 },
        { date: 'Week 2', revenue: 18500 },
        { date: 'Week 3', revenue: 16800 },
        { date: 'Week 4', revenue: 22400 },
      ];
    case '90d':
      return [
        { date: 'Month 1', revenue: 45000 },
        { date: 'Month 2', revenue: 52000 },
        { date: 'Month 3', revenue: 61000 },
      ];
    case '12m':
    default:
      return [
        { date: 'Jan', revenue: 12400 },
        { date: 'Feb', revenue: 14200 },
        { date: 'Mar', revenue: 15800 },
        { date: 'Apr', revenue: 18900 },
        { date: 'May', revenue: 21000 },
        { date: 'Jun', revenue: 24500 },
        { date: 'Jul', revenue: 22800 },
        { date: 'Aug', revenue: 26400 },
        { date: 'Sep', revenue: 29100 },
        { date: 'Oct', revenue: 31500 },
        { date: 'Nov', revenue: 35200 },
        { date: 'Dec', revenue: 42800 },
      ];
  }
}

export const CATEGORY_DATA: CategoryData[] = [
  { category: 'Electronics', orders: 1240 },
  { category: 'Apparel', orders: 980 },
  { category: 'Home Goods', orders: 850 },
  { category: 'Books', orders: 420 },
  { category: 'Beauty', orders: 650 },
];

export const SEGMENT_DATA: SegmentData[] = [
  { name: 'New Users', value: 45, color: 'hsl(var(--primary))' },
  { name: 'Returning', value: 35, color: '#3b82f6' },
  { name: 'Inactive', value: 20, color: '#f43f5e' },
];