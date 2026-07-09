import { defineStore } from 'pinia'
// import api from '@/config/api'
import { useUserStore } from '@/store/data-store'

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
    // async getTransactions(page, pageSize) {
    //   this.loading = true
    //   this.error = null
    //   try {
    //     const response = await api.get('/transactions', {
    //       params: {
    //         page: page || this.page,
    //         pageSize: pageSize || this.pageSize,
    //       },
    //     })
    //     this.transactions = response?.data?.data || []

    //     const meta = response?.data?.meta || {}
    //     this.totalItems = meta.totalItems || 0
    //     this.page = meta.page || page
    //     this.pageSize = meta.pageSize || pageSize
    //   } catch (err) {
    //     this.error = err.message || err.message || 'failed to fetch transaction'
    //   } finally {
    //     this.loading = false
    //   }
    // },
    async getTransactions(page, pageSize) {
      this.loading = true
      this.error = null

      try {
        const userStore = useUserStore()

        const currentPage = page || this.page
        const currentPageSize = pageSize || this.pageSize

        const allTransactions = userStore.currentUser?.transactions || []

        const start = (currentPage - 1) * currentPageSize
        const end = start + currentPageSize

        this.transactions = allTransactions.slice(start, end)

        this.totalItems = allTransactions.length
        this.page = currentPage
        this.pageSize = currentPageSize
      } catch (err) {
        this.error = err.message || 'failed to fetch transaction'
      } finally {
        this.loading = false
      }
    },
  },
})
