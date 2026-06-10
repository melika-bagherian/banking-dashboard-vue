import { defineStore } from 'pinia'
import api from '@/config/api'

export const useUserTransactions = defineStore('transaction', {
  state: () => ({
    transactions: [],
    loading: false,
    error: null,
    // pagination implementing:
    totalItems: 0,
    page: 1,
    pageSize: 5,
    // hasAccount : false
  }),
  actions: {
    async getTransactions(page, pageSize) {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/transactions', {
          params: {
            page: page || this.page,
            pageSize: pageSize || this.pageSize,
          },
        })
        this.transactions = response?.data?.data || []

        const meta = response?.data?.meta || {}
        this.totalItems = meta.totalItems || 0
        this.page = meta.page || page
        this.pageSize = meta.pageSize || pageSize
      } catch (err) {
        this.error = err.message || err.message || 'failed to fetch transaction'
      } finally {
        this.loading = false
      }
    },
  },
})
