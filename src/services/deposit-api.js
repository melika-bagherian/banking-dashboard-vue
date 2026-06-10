import { useUserDeposit } from '@/store/deposit-store'
import api from '@/config/api'
const store = useUserDeposit()

export async function getDeposits() {
  try {
    const response = await api.get('/deposit-account')
    store.deposit = response?.data?.data || []
    store.meta = response?.data?.meta || null
    console.log(store.deposit)
    store.accountId = response.data.data[0].accountId
    console.log(store.accountId)
  } catch (err) {
    console.error(err)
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
