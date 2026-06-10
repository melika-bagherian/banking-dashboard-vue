import { defineStore } from 'pinia'

export const useUserDeposit = defineStore('deposit', {
  state: () => ({
    firstName: '',
    lastName: '',
    postalCode: '',
    address: '',
    nationalCardImage: null,
    deposit: [],
    accounts: [],
    accountId: null,
    loading: false,
    error: null,
  }),

  getters: {
    hasAccount: (state) => state.deposit.length > 0,
    firstAccount: (state) => state.deposit[0] || null,
  },
})
