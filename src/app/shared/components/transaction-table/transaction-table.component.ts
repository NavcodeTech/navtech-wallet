
import { Component, Input } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Transaction } from '../../models/dashboard.model';

@Component({
  selector: 'app-transaction-table',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './transaction-table.component.html',
  styleUrl: './transaction-table.component.scss'
})
export class TransactionTableComponent {

  @Input() transactions: Transaction[] = [];

  @Input() searchText = '';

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

}
