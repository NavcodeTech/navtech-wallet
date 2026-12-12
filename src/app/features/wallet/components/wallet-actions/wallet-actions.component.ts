import { Component, EventEmitter, inject, input, Output, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { WalletService } from '../../../../core/services/wallet.service';
import { TransactionResponse, WalletDetails } from '../../../../shared/models/wallet.model';

interface WalletAction {
  name: string;
  icon: string;
}

interface WalletRecipient {
  userId: number;
  username: string;
}

@Component({
  selector: 'app-wallet-actions',
  standalone: true,
  templateUrl: './wallet-actions.component.html',
  styleUrl: './wallet-actions.component.scss',
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class WalletActionsComponent {
  private fb = inject(FormBuilder);
  private walletService = inject(WalletService);

  readonly walletDetails = input<WalletDetails | null>(null);
  readonly actionSelected = output<string>();
  readonly recipient = signal<WalletRecipient | null>(null);
  readonly recipientLookupMessage = signal<string | null>(null);

  @Output() transactionSubmitted =
    new EventEmitter<TransactionResponse>();

  private readonly mockRecipients = new Map<number, string>([
    [1001, 'Aarav Sharma'],
    [1002, 'Priya Patel'],
    [1003, 'Rahul Verma']
  ]);

  readonly actions: WalletAction[] = [
    { name: 'Send Money', icon: 'bi-send' },
    { name: 'Request Payment', icon: 'bi-arrow-down-left-circle' },
    { name: 'Pay Bills', icon: 'bi-receipt' },
    { name: 'Beneficiary', icon: 'bi-person-plus' },
    { name: 'Subscription', icon: 'bi-credit-card' },
    { name: 'Add Balance', icon: 'bi-plus-lg' }
  ];

  activeAction: 'ADD_MONEY' | 'TRANSFER' | null = null;

  isSubmitting = false;
  errorMessage: string | null = null;
  response: TransactionResponse | null = null;

  addMoneyForm = this.fb.group({
    amount: [null as number | null, [
      Validators.required,
      Validators.min(0.01)
    ]]
  });

  transferForm = this.fb.group({
    receiverId: [null as number | null, [
      Validators.required,
      Validators.min(1)
    ]],
    amount: [null as number | null, [
      Validators.required,
      Validators.min(0.01)
    ]]
  });

  constructor() {}

  selectAction(name: string): void {
    this.actionSelected.emit(name);
  }

  openAddMoney(): void {
    this.resetState();
    this.resetRecipientLookup();
    this.addMoneyForm.reset();
    this.activeAction = 'ADD_MONEY';
  }

  openTransfer(): void {
    this.resetState();
    this.resetRecipientLookup();
    this.transferForm.reset();
    this.activeAction = 'TRANSFER';
  }

  lookupRecipient(event: Event): void {
    const userId = Number((event.target as HTMLInputElement).value);

    if (!Number.isInteger(userId) || userId < 1) {
      this.resetRecipientLookup();
      return;
    }

    const username = this.mockRecipients.get(userId);

    if (!username) {
      this.recipient.set(null);
      this.recipientLookupMessage.set(
        'No demo recipient found. Try user ID 1001, 1002, or 1003.'
      );
      return;
    }

    this.recipient.set({ userId, username });
    this.recipientLookupMessage.set(null);
  }

  submitAddMoney(): void {
    if (this.addMoneyForm.invalid || this.isSubmitting) {
      this.addMoneyForm.markAllAsTouched();
      return;
    }

    const amount = Number(this.addMoneyForm.value.amount);

    this.isSubmitting = true;
    this.errorMessage = null;

    this.walletService.addMoney(amount).subscribe({
      next: (result) => this.handleResponse(result),
      error: (error) => this.handleError(error)
    });
  }

  submitTransfer(): void {
    if (this.transferForm.invalid || this.isSubmitting) {
      this.transferForm.markAllAsTouched();
      return;
    }

    const receiverId = Number(this.transferForm.value.receiverId);
    const amount = Number(this.transferForm.value.amount);

    this.isSubmitting = true;
    this.errorMessage = null;

    this.walletService.transferMoney(receiverId, amount).subscribe({
      next: (result) => this.handleResponse(result),
      error: (error) => this.handleError(error)
    });
  }

  private handleResponse(result: TransactionResponse): void {
    this.response = result;
    this.isSubmitting = false;
    this.transactionSubmitted.emit(result);
  }

  private handleError(error: any): void {
    this.errorMessage =
      error.error?.message || 'Unable to process your request.';

    this.isSubmitting = false;
  }

  close(): void {
    if (this.isSubmitting) {
      return;
    }

    this.activeAction = null;
    this.resetState();
    this.resetRecipientLookup();
  }

  private resetState(): void {
    this.response = null;
    this.errorMessage = null;
  }

  private resetRecipientLookup(): void {
    this.recipient.set(null);
    this.recipientLookupMessage.set(null);
  }
}
