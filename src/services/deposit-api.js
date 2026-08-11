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
  // const error = ref('')

  try {
    const userStore = useUserStore()
    const user = userStore.currentUser

    if (!user) {
      throw new Error('کاربر پیدا نشد')
    }

    if (user.hasAccount) {
      throw new Error('این کاربر قبلاً حساب دارد')
    }

    if (store.firstName !== user.firstName || store.lastName !== user.lastName) {
      throw new Error('نام و نام خانوادگی با اطلاعات حساب مطابقت ندارد')
    }

    if (!/^\d{10}$/.test(store.postalCode)) {
      throw new Error('کد پستی باید دقیقاً ۱۰ رقم باشد')
    }

    const account = generateFakeAccount({
      postalCode: store.postalCode,
      address: store.address,
      nationalCardImage: store.nationalCardImage,
    })

    user.account = account
    user.hasAccount = true
    user.transactions = generateFakeTransactions()

    store.accountId = account.accountId
    store.deposit = [account]

    return {
      status: 201,
      data: {
        data: account,
      },
    }
  } catch (err) {
    console.error(err)
    store.error = err
    throw err
  } finally {
    store.loading = false
  }
}

function generateFakeAccount({ postalCode, address, nationalCardImage }) {
  const randomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

  const randomDigits = (length) =>
    Array.from({ length }, () => Math.floor(Math.random() * 10)).join('')

  return {
    accountId: `ACC-${randomNumber(100000, 999999)}`,

    balance: randomNumber(1000000, 50000000),

    cardNumber: randomDigits(16),

    shebaNumber: `IR${randomDigits(24)}`,

    postalCode,

    address,

    nationalCardImage,

    upcomingInstalment: {
      amount: randomNumber(500000, 5000000),
      dueDate: '2025-08-15',
    },

    score: {
      amount: randomNumber(500, 1000),
      paymentPeriod: randomNumber(6, 24),
    },
  }
}

function generateFakeTransactions() {
  const titles = {
    deposit: ['Salary', 'Transfer', 'Deposit', 'Refund'],
    withdraw: ['Netflix', 'Shopping', 'Bill Payment', 'Online Purchase'],
  }

  const transactions = []
  const transactionCount = Math.floor(Math.random() * 4) + 5

  for (let i = 1; i <= transactionCount; i++) {
    const type = Math.random() < 0.5 ? 'deposit' : 'withdraw'

    const titleList = titles[type]
    const title = titleList[Math.floor(Math.random() * titleList.length)]

    transactions.push({
      id: i,
      title,
      type,
      amount: Math.floor(Math.random() * 100) * 50000 + 50000,
      date: generateRandomDate(),
    })
  }

  return transactions
}

function generateRandomDate() {
  const start = new Date(2025, 6, 1)
  const end = new Date()

  const randomTime = start.getTime() + Math.random() * (end.getTime() - start.getTime())

  return new Date(randomTime).toISOString().split('T')[0]
}
