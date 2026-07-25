import { useUserDeposit } from '@/store/deposit-store'
import api from '@/config/api'
import { users } from '@/mock/database'
const store = useUserDeposit()

import { useUserStore } from '@/store/data-store'

// export async function getDeposits() {
//   try {
//     const response = await api.get('/deposit-account')
//     store.deposit = response?.data?.data || []
//     store.meta = response?.data?.meta || null
//     console.log(store.deposit)
//     store.accountId = response.data.data[0].accountId
//     console.log(store.accountId)
//   } catch (err) {
//     console.error(err)
//   } finally {
//     store.loading = false
//   }
// }

export async function getDeposits() {
  const userStore = useUserStore()
  const userId = localStorage.getItem('currentUserId')

  store.loading = true
  store.error = null

  console.time('restore')
  if (!userStore.currentUser) {
    const user = users.find((item) => item.id === Number(userId))
    if (user) {
      userStore.setCurrentUser(user)
      userStore.setUserData(user.firstName, user.lastName, user.phoneNumber)
    }
  }

  console.timeEnd('restore')

  try {
    if (!userStore.currentUser || !userStore.currentUser.account) {
      store.deposit = []
      store.accountId = null
      return
    }
    store.deposit = [userStore.currentUser.account]
    store.accountId = userStore.currentUser.account.accountId
    console.log('Deposit Store:', store.deposit)
  } catch (err) {
    console.error(err)
    store.error = err
  } finally {
    store.loading = false
  }
}

export async function deleteDeposit() {
  store.loading = true
  store.error = null
  try {
    const response = await api.delete('/deposit-account', {
      data: { accountId: store.accountId },
    })
    console.log('حذف شد:', response.data)
    store.deposit = []
  } catch (err) {
    console.error(err)
    store.error = err
  } finally {
    store.loading = false
  }
}

export async function checkPersonalInfo() {
  store.loading = true
  store.error = null
  const formData = new FormData()
  formData.append('firstName', store.firstName)
  formData.append('lastName', store.lastName)
  formData.append('postalCode', store.postalCode)
  formData.append('address', store.address)
  formData.append('nationalCardImage', store.nationalCardImage)
  try {
    const response = await api.post('/deposit-account', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    console.log('informations send successfully ✅')
    store.accountId = response.data.data.accountId
    return response
  } catch (err) {
    console.error(err)
  } finally {
    store.loading = false
  }
}
