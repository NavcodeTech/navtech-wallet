
export interface DashboardStat {
  title: string;
  amount: string;
  icon: string;
  color: string;
  change: string;
}

export interface MenuItem {
  name: string;
  icon: string;
}

export interface Transaction {
  date?: string;
  description: string;
  category: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  createdAt: string;
}
