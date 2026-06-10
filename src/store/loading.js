import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loadPage', {
  state: () => ({
    isLoading: false,
  }),
  actions: {
    start() {
      this.isLoading = true
    },
    stop() {
      this.isLoading = false
    },
  },
})
