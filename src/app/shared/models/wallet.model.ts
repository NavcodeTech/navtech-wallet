// export interface WalletBalance {
//   walletId: number;
//   userId: number;
//   balance: number;
//   currency: string;
//   status: string;
// }


export interface WalletBalance {
  balance: number;
}

export interface WalletDetails {
  userId: number;
  username: string;
  walletId: number;
  balance: number;
}

export interface WalletTransaction {
  id: number;
  senderId: number | null;
  receiverId: number | null;
  amount: number;
  referenceId: string;
  type: 'CREDIT' | 'DEBIT' | 'TRANSFER';
  status: 'SUCCESS' | 'PENDING' | 'FAILED' | string;
  createdAt: string;
  description?: string;
  category?: string;
}

export interface TransactionResponse {
  transactionId: number;
  status: string;
  message: string;
}

