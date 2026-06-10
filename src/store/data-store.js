import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    firstName: null,
    lastName: null,
    phoneNumber: null,
    error: null,
  }),
  actions: {
    setUserData(first, last, phone) {
      this.firstName = first
      this.lastName = last
      this.phoneNumber = phone
    },
  },
})
