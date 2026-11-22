import axios from 'axios'
import router from './router'
import { API_BASE_URL, SERVER_URL } from './lib/api-config'

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  withXSRFToken: true,
})

export const initializeCsrf = () =>
  axiosClient.get(`${SERVER_URL}/sanctum/csrf-cookie`)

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
