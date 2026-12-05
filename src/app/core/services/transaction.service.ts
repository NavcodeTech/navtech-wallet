
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../api/api-const';
import { TransactionPage } from '../../shared/models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private http = inject(HttpClient);

  private readonly baseUrl = environment.walletApiUrl;

  getTransactions(
    page = 0,
    size = 10
  ): Observable<TransactionPage> {

    const endpoint = environment.endpoints.transactions;

    if (!endpoint) {
      throw new Error('Transaction endpoint is not configured');
    }

    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<TransactionPage>(
      `${this.baseUrl}${endpoint}`,
      { params }
    );
  }

}
