import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    firstName: null,
    lastName: null,
    phoneNumber: null,
    error: null,
    currentUser: null,
  }),
  actions: {
    setUserData(first, last, phone) {
      this.firstName = first
      this.lastName = last
      this.phoneNumber = phone
    },
    setCurrentUser(user) {
      this.currentUser = user
    },
  },
})
