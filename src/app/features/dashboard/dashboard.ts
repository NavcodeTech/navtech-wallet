
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Chart,
  ChartConfiguration,
  registerables
} from 'chart.js';

Chart.register(...registerables);

interface DashboardStat {
  title: string;
  amount: string;
  icon: string;
  color: string;
  change: string;
}

interface Transaction {
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements AfterViewInit, OnDestroy {

  @ViewChild('financeChart')
  financeChart!: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  activeMenu = 'Dashboard';

  searchText = '';

  menuItems = [
    { name: 'Dashboard', icon: 'bi-grid' },
    { name: 'Accounts', icon: 'bi-wallet2' },
    { name: 'Transactions', icon: 'bi-arrow-left-right' },
    { name: 'Payments', icon: 'bi-send' },
    { name: 'Analytics', icon: 'bi-bar-chart' },
    { name: 'Investments', icon: 'bi-graph-up-arrow' },
    { name: 'Beneficiaries', icon: 'bi-people' }
  ];

  stats: DashboardStat[] = [
    {
      title: 'Total Balance',
      amount: '₹24,850.75',
      icon: 'bi-currency-rupee',
      color: 'blue',
      change: '+12.5%'
    },
    {
      title: 'Monthly Income',
      amount: '₹8,450',
      icon: 'bi-wallet',
      color: 'purple',
      change: '+8.2%'
    },
    {
      title: 'Monthly Expenses',
      amount: '₹5,920',
      icon: 'bi-receipt',
      color: 'blue',
      change: '-3.4%'
    },
    {
      title: 'Savings',
      amount: '₹2,530',
      icon: 'bi-piggy-bank',
      color: 'teal',
      change: '+15.3%'
    },
    {
      title: 'Pending Payments',
      amount: '₹1,200',
      icon: 'bi-hourglass-split',
      color: 'yellow',
      change: '2 pending'
    }
  ];

  transactions: Transaction[] = [
    {
      date: 'Jan 08, 2026',
      description: 'Amazon Purchase',
      category: 'Shopping',
      amount: 120.50,
      type: 'DEBIT',
      status: 'PENDING'
    },
    {
      date: 'Jan 07, 2026',
      description: 'Salary Credit',
      category: 'Income',
      amount: 3500,
      type: 'CREDIT',
      status: 'SUCCESS'
    },
    {
      date: 'Jan 06, 2026',
      description: 'Electricity Bill',
      category: 'Utilities',
      amount: 85,
      type: 'DEBIT',
      status: 'PENDING'
    },
    {
      date: 'Jan 05, 2026',
      description: 'Netflix Subscription',
      category: 'Entertainment',
      amount: 15.99,
      type: 'DEBIT',
      status: 'SUCCESS'
    },
    {
      date: 'Jan 04, 2026',
      description: 'Bank Transfer',
      category: 'Transfer',
      amount: 500,
      type: 'DEBIT',
      status: 'FAILED'
    },
    {
      date: 'Jan 03, 2026',
      description: 'Wallet Recharge',
      category: 'Add Money',
      amount: 1000,
      type: 'CREDIT',
      status: 'SUCCESS'
    }
  ];

  quickActions = [
    { name: 'Send Money', icon: 'bi-send' },
    { name: 'Request Payment', icon: 'bi-arrow-down-left-circle' },
    { name: 'Pay Bills', icon: 'bi-receipt' },
    { name: 'Beneficiary', icon: 'bi-person-plus' },
    { name: 'Subscription', icon: 'bi-credit-card' },
    { name: 'Add Balance', icon: 'bi-plus-lg' }
  ];

  get filteredTransactions(): Transaction[] {
    const search = this.searchText.trim().toLowerCase();

    if (!search) {
      return this.transactions;
    }

    return this.transactions.filter(transaction =>
      transaction.description.toLowerCase().includes(search) ||
      transaction.category.toLowerCase().includes(search) ||
      transaction.status.toLowerCase().includes(search)
    );
  }

  ngAfterViewInit(): void {
    this.createFinanceChart();
  }

  private createFinanceChart(): void {

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: [
          'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ],
        datasets: [
          {
            label: 'Income',
            data: [40, 32, 25, 30, 34, 30, 26, 29, 27, 35, 30, 37],
            backgroundColor: '#203f86',
            borderRadius: 8,
            barThickness: 8
          },
          {
            label: 'Expense',
            data: [20, 20, 20, 13, 20, 20, 14, 14, 20, 20, 15, 20],
            backgroundColor: '#37c4b1',
            borderRadius: 8,
            barThickness: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: '#172554',
            padding: 12
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            border: {
              display: false
            }
          },
          y: {
            beginAtZero: true,
            max: 50,
            ticks: {
              stepSize: 10,
              callback: value => `${value}k`
            },
            grid: {
              color: '#edf0f5'
            },
            border: {
              display: false
            }
          }
        }
      }
    };

    this.chart = new Chart(
      this.financeChart.nativeElement,
      config
    );
  }

  selectMenu(name: string): void {
    this.activeMenu = name;
  }

  handleQuickAction(action: string): void {
    console.log(`${action} selected`);
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}
