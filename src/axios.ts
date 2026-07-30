import axios from 'axios'
import router from './router'

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
  withCredentials: true,
  withXSRFToken: true,
})

export const initializeCsrf = () =>
  axiosClient.get(`${import.meta.env.VITE_PUBLIC_SERVER_URL}/sanctum/csrf-cookie`)

axiosClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      router.push({ name: 'register' })
    }
    return Promise.reject(error)
  },
)

export default axiosClient
