import axios from 'axios'
import { getAccessToken } from '../services/user'
import { toast } from 'vue3-toastify'

const Base_URL = '/'
const api = axios.create({
  baseURL: Base_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token && token !== 'null' && token !== 'undefined') {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

//!Handle 401 error
api.interceptors.response.use(
  (r) => r,
  (error) => {
    const message = error.response?.data?.message || 'لطفا دوباره تلاش کنید'
    toast.error(message)
    // if (error.response?.status === 401) {
    //   console.log('401 unhandled error')
    // }
    return Promise.reject(error)
  },
)

//!handle network error
//!CORS
//!infinite refresh loop
//!slow req
//!component unmount while req pend
//!unexpected response shape

//? set loading

export default api
