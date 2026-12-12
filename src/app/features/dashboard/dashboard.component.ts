
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  Chart,
  ChartConfiguration,
  registerables
} from 'chart.js';

import {
  DashboardStat,
  MenuItem,
  Transaction
} from '../../shared/models/dashboard.model';

import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { TopbarComponent } from '../../shared/components/topbar/topbar.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { TransactionTableComponent } from '../../shared/components/transaction-table/transaction-table.component';
import { WalletBalance, WalletTransaction } from '../../shared/models/wallet.model';
import { WalletService } from '../../core/services/wallet.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    TopbarComponent,
    StatCardComponent,
    TransactionTableComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements AfterViewInit, OnDestroy {

  @ViewChild('financeChart')
  financeChart!: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  activeMenu = 'Dashboard';

  searchText = '';

  mobileMenuOpen = false;

  private walletService = inject(WalletService);
  private changeDetector = inject(ChangeDetectorRef);

  walletBalance: WalletBalance | null = null;

  isBalanceLoading = false;

  balanceError: string | null = null;

  transactions: Transaction[] = [];
  isTransactionsLoading = false;
  transactionError: string | null = null;

  ngOnInit(): void {
    this.loadWalletBalance();
    this.loadTransactions();
    this.loadStaticTransactions();
  }

  loadWalletBalance(): void {

  this.isBalanceLoading = true;
  this.balanceError = null;

  this.walletService.getBalance().subscribe({

    next: (response) => {
      this.walletBalance = { balance: response };
      this.isBalanceLoading = false;
      this.changeDetector.markForCheck();

      console.log('Wallet balance:', response);
    },

    error: (error) => {
      this.isBalanceLoading = false;

      this.balanceError =
        error.status === 401 || error.status === 403
          ? 'Authentication failed. Please log in again.'
          : 'Unable to load wallet balance. Please try again.';

      this.changeDetector.markForCheck();
      console.error('Wallet API error:', error);
    }

  });
  }

  loadTransactions(): void {

  this.isTransactionsLoading = true;
  this.transactionError = null;

  this.walletService.getTransactionHistory().subscribe({

    next: (response: WalletTransaction[]) => {
      this.transactions = response.map(transaction => this.mapTransaction(transaction));
      this.isTransactionsLoading = false;
    },

    error: (error) => {
      console.error('Transaction history error:', error);

      this.transactionError =
        error.error?.message ?? 'Unable to load transactions';

      this.isTransactionsLoading = false;
    }
  });
  }

  private mapTransaction(transaction: WalletTransaction): Transaction {
    const status =
      transaction.status === 'PENDING' ||
      transaction.status === 'FAILED'
        ? transaction.status
        : 'SUCCESS';

    return {
      date: transaction.createdAt,
      createdAt: transaction.createdAt,
      description: transaction.description ?? 'Wallet transaction',
      category: transaction.category ?? 'General',
      amount: transaction.amount,
      type: transaction.type === 'CREDIT' ? 'CREDIT' : 'DEBIT',
      status
    };
  }

  menuItems: MenuItem[] = [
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
  
  loadStaticTransactions(): void {
  this.transactions.push(
    {
      createdAt: 'Jan 08, 2026',
      description: 'Amazon Purchase',
      category: 'Shopping',
      amount: 120.50,
      type: 'DEBIT',
      status: 'PENDING'
    },
    {
      createdAt: 'Jan 07, 2026',
      description: 'Salary Credit',
      category: 'Income',
      amount: 3500,
      type: 'CREDIT',
      status: 'SUCCESS'
    },
    {
      createdAt: 'Jan 06, 2026',
      description: 'Electricity Bill',
      category: 'Utilities',
      amount: 85,
      type: 'DEBIT',
      status: 'PENDING'
    },
    {
      createdAt: 'Jan 05, 2026',
      description: 'Netflix Subscription',
      category: 'Entertainment',
      amount: 15.99,
      type: 'DEBIT',
      status: 'SUCCESS'
    },
    {
      createdAt: 'Jan 04, 2026',
      description: 'Bank Transfer',
      category: 'Transfer',
      amount: 500,
      type: 'DEBIT',
      status: 'FAILED'
    },
    {
      createdAt: 'Jan 03, 2026',
      description: 'Wallet Recharge',
      category: 'Add Money',
      amount: 1000,
      type: 'CREDIT',
      status: 'SUCCESS'
    }
  );
  }

  quickActions = [
    { name: 'Send Money', icon: 'bi-send' },
    { name: 'Request Payment', icon: 'bi-arrow-down-left-circle' },
    { name: 'Pay Bills', icon: 'bi-receipt' },
    { name: 'Beneficiary', icon: 'bi-person-plus' },
    { name: 'Subscription', icon: 'bi-credit-card' },
    { name: 'Add Balance', icon: 'bi-plus-lg' }
  ];

  ngAfterViewInit(): void {
    this.createFinanceChart();
  }

  selectMenu(name: string): void {
    this.activeMenu = name;
  }

  updateSearch(value: string): void {
    this.searchText = value;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  handleQuickAction(action: string): void {
    console.log(`${action} selected`);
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

    this.chart = new Chart(this.financeChart.nativeElement, config);
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}
