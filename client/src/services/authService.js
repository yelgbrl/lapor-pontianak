import api from '../lib/api'

// Mengirim data registrasi ke backend.
export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData)
  return response.data
}

// Mengirim data login ke backend.
export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  return response.data
}

// Mengambil profil pengguna yang sedang login.
export const getCurrentUser = async (token) => {
  const response = await api.get('/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return response.data
}
