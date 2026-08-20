export type TransactionStatus = 'Completed' | 'Pending' | 'Failed';

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  date: string; // YYYY-MM-DD for reliable sorting
  amount: number;
  status: TransactionStatus;
}

export const TRANSACTIONS_DATA: Transaction[] = [
  { id: 'TXN-1001', customer: 'Sophia Martinez', email: 'sophia@example.com', date: '2026-08-19', amount: 349.99, status: 'Completed' },
  { id: 'TXN-1002', customer: 'Liam Johnson', email: 'liam@example.com', date: '2026-08-18', amount: 120.00, status: 'Pending' },
  { id: 'TXN-1003', customer: 'Ava Williams', email: 'ava@example.com', date: '2026-08-18', amount: 89.50, status: 'Failed' },
  { id: 'TXN-1004', customer: 'Noah Brown', email: 'noah@example.com', date: '2026-08-17', amount: 1250.00, status: 'Completed' },
  { id: 'TXN-1005', customer: 'Emma Davis', email: 'emma@example.com', date: '2026-08-16', amount: 45.00, status: 'Completed' },
  { id: 'TXN-1006', customer: 'Oliver Miller', email: 'oliver@example.com', date: '2026-08-15', amount: 670.25, status: 'Pending' },
  { id: 'TXN-1007', customer: 'Isabella Wilson', email: 'isabella@example.com', date: '2026-08-14', amount: 210.80, status: 'Completed' },
  { id: 'TXN-1008', customer: 'Ethan Moore', email: 'ethan@example.com', date: '2026-08-13', amount: 95.00, status: 'Failed' },
  { id: 'TXN-1009', customer: 'Mia Taylor', email: 'mia@example.com', date: '2026-08-12', amount: 540.00, status: 'Completed' },
  { id: 'TXN-1010', customer: 'Lucas Anderson', email: 'lucas@example.com', date: '2026-08-11', amount: 310.00, status: 'Pending' },
  { id: 'TXN-1011', customer: 'Harper Thomas', email: 'harper@example.com', date: '2026-08-10', amount: 175.50, status: 'Completed' },
  { id: 'TXN-1012', customer: 'Benjamin Jackson', email: 'benjamin@example.com', date: '2026-08-09', amount: 880.00, status: 'Completed' },
];