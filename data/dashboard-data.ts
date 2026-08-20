export interface Order {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  status: 'Completed' | 'Processing' | 'Cancelled';
  date: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  ordersCount: number;
  totalSpent: number;
  lastOrder: string;
  status: 'Active' | 'Inactive';
}

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-9901', customer: 'Sophia Martinez', email: 'sophia@example.com', items: 3, total: 249.99, status: 'Completed', date: '2026-08-19' },
  { id: 'ORD-9902', customer: 'Liam Johnson', email: 'liam@example.com', items: 1, total: 45.00, status: 'Processing', date: '2026-08-19' },
  { id: 'ORD-9903', customer: 'Ava Williams', email: 'ava@example.com', items: 5, total: 520.50, status: 'Completed', date: '2026-08-18' },
  { id: 'ORD-9904', customer: 'Noah Brown', email: 'noah@example.com', items: 2, total: 110.00, status: 'Cancelled', date: '2026-08-17' },
  { id: 'ORD-9905', customer: 'Emma Davis', email: 'emma@example.com', items: 4, total: 310.00, status: 'Completed', date: '2026-08-16' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'CUST-01', name: 'Sophia Martinez', email: 'sophia@example.com', ordersCount: 12, totalSpent: 2840.00, lastOrder: '2026-08-19', status: 'Active' },
  { id: 'CUST-02', name: 'Liam Johnson', email: 'liam@example.com', ordersCount: 3, totalSpent: 320.00, lastOrder: '2026-08-19', status: 'Active' },
  { id: 'CUST-03', name: 'Ava Williams', email: 'ava@example.com', ordersCount: 8, totalSpent: 1950.50, lastOrder: '2026-08-18', status: 'Active' },
  { id: 'CUST-04', name: 'Noah Brown', email: 'noah@example.com', ordersCount: 1, totalSpent: 110.00, lastOrder: '2026-08-17', status: 'Inactive' },
  { id: 'CUST-05', name: 'Emma Davis', email: 'emma@example.com', ordersCount: 15, totalSpent: 4200.00, lastOrder: '2026-08-16', status: 'Active' },
];