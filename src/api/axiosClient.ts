import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const axiosClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

axiosClient.interceptors.request.use(
  (config) => {

    const token = document.querySelector('meta[name="csrf-token"]')?.content
    if (token) {
      config.headers['X-CSRF-TOKEN'] = token
    }

    const authToken = localStorage.getItem('auth_token')
    if (authToken) {
      config.headers['Authorization'] = `Bearer ${authToken}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

axiosClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {

    if (error.response?.status === 401) {

      console.warn('Unauthorized access - redirecting to login')
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }

    if (error.response?.status === 403) {
      console.warn('Access forbidden')
    }

    if (error.response?.status === 404) {
      console.warn('Resource not found')
    }

    if (error.response?.status === 500) {
      console.error('Server error')
    }

    return Promise.reject(error)
  }
)

export default axiosClient
