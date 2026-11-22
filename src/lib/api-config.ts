export const API_BASE_URL = import.meta.env.VITE_PUBLIC_API_URL || '/api'

export const SERVER_URL =
  import.meta.env.VITE_PUBLIC_SERVER_URL || (typeof window !== 'undefined' ? window.location.origin : '')
