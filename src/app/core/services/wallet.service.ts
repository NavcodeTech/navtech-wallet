
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../api/api-const';
import { TransactionResponse, WalletBalance, WalletTransaction } from '../../shared/models/wallet.model';

@Injectable({
  providedIn: 'root'
})
export class WalletService {

  private http = inject(HttpClient);

  private readonly baseUrl = environment.walletApiUrl;

  getBalance(): Observable<WalletBalance> {

    const endpoint = environment.endpoints.walletBalance;

    if (!endpoint) {
      throw new Error('Wallet balance endpoint is not configured');
    }

    return this.http.get<WalletBalance>(
      `${this.baseUrl}${endpoint}`
    );
  }

   // Get logged-in user's transaction history
  getTransactionHistory(): Observable<WalletTransaction[]> {
    return this.http.get<WalletTransaction[]>(
      `${this.baseUrl}${environment.endpoints.transactions}`
    );
  }

  // Add money
  addMoney(amount: number): Observable<TransactionResponse> {

    const params = new HttpParams()
      .set('amount', amount.toString());

    return this.http.post<TransactionResponse>(
      `${this.baseUrl}/add-money`,
      null,
      { params }
    );
  }

  // Debit money
  debitMoney(amount: number): Observable<TransactionResponse> {

    const params = new HttpParams()
      .set('amount', amount.toString());

    return this.http.post<TransactionResponse>(
      `${this.baseUrl}/debit`,
      null,
      { params }
    );
  }

  // Transfer money
  transferMoney(
    receiverId: number,
    amount: number
  ): Observable<TransactionResponse> {

    const params = new HttpParams()
      .set('receiverId', receiverId.toString())
      .set('amount', amount.toString());

    return this.http.post<TransactionResponse>(
      `${this.baseUrl}/transfer`,
      null,
      { params }
    );
  }

}
