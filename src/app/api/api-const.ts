
export const environment = {
  production: false,

  authApiUrl: 'http://localhost:8080',

  walletApiUrl: 'http://localhost:9090',

  endpoints: {
    walletBalance: '/wallet-service/balance',
    transactions: '/wallet-service/history'
  }
};
