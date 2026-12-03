import axios from 'axios'

// Membuat konfigurasi dasar komunikasi dengan backend.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

export default api
