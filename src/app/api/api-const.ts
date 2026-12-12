
export const environment = {
  production: false,

  authApiUrl: 'http://localhost:8080',

  walletApiUrl: 'http://localhost:9090',

  endpoints: {
    walletBalance: '/wallet-service/balance',
    walletDetails: '/wallet-service/wallet-details',
    transactions: '/wallet-service/history',
    addMoney: '/wallet-service/add-money',
    debitMoney: '/wallet-service/debit-money',
    transferMoney: '/wallet-service/transfer-money'
  }
};
