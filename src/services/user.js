import api from '../config/api'
import { users } from '@/mock/database'

function setTokens(token, expire) {
  const date = new Date(Date.now() + expire * 1000)
  document.cookie = `token=${token};expires=${date.toUTCString()}; path=/; Secure; SameSite=Strict`
}

function getCookie(name) {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop().split(';').shift()
}

export function getAccessToken() {
  const token = getCookie('token')
  return token
}

export async function logout() {
  try {
    const response = await api.post('auth/logout')
    console.log(response)
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
  } catch (error) {
    console.log(error)
  }
}

// export async function login(phoneNumber, password) {
//   const { data } = await api.post('/auth/login', { phoneNumber, password })

//   const token = data.data.token
//   setTokens(token, data.data.expiresIn)
//   return data
// }

export async function login(phoneNumber, password) {
  const user = users.find((user) => user.phoneNumber === phoneNumber && user.password === password)

  if (!user) {
    throw new Error('شماره موبایل یا رمز عبور اشتباه است')
  }

  return {
    data: {
      user,
    },
  }
}

export function CreateDepositAccount(firstName, lastName, address, postalCode, nationalCardImage) {
  const { data } = api.post('/deposit-account', {
    firstName,
    lastName,
    address,
    postalCode,
    nationalCardImage,
  })
  setTokens(data.data.token, data.data.expiresIn)
  return data
}
