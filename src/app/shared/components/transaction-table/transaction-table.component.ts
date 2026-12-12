
import { Component, computed, input } from '@angular/core';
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

  readonly transactions = input<Transaction[]>([]);

  readonly searchText = input('');

  readonly filteredTransactions = computed(() => {
    const search = this.searchText().trim().toLowerCase();
    const transactions = this.transactions();

    return search
      ? transactions.filter(transaction =>
          transaction.description.toLowerCase().includes(search) ||
          transaction.category.toLowerCase().includes(search) ||
          transaction.status.toLowerCase().includes(search)
        )
      : transactions;
  });

}
