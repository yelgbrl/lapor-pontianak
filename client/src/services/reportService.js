import api from '../lib/api'

export const getCategories = async () => {
  const response = await api.get('/categories')
  return response.data
}

export const createReport = async (reportData) => {
  const response = await api.post('/reports', reportData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  })

  return response.data
}

// Mengambil semua laporan milik pengguna yang sedang login.
export const getMyReports = async () => {
  const response = await api.get('/reports/my', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  })

  return response.data
}

// Mengambil detail laporan berdasarkan ID.
export const getReportById = async (id) => {
  const response = await api.get(`/reports/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  })

  return response.data
}


// Mengambil seluruh laporan untuk dashboard admin.
export const getAllReports = async () => {
  const response = await api.get('/reports/all', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  })

  return response.data
}

// Memperbarui status dan catatan penanganan laporan.
export const updateReportStatus = async (id, status, handlingNote) => {
  const response = await api.patch(
    `/reports/${id}/status`,
    { status, handlingNote },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    },
  )

  return response.data
}

// Melacak laporan berdasarkan kode pelacakan secara publik.
export const trackReport = async (trackingCode) => {
  const response = await api.get(
    `/reports/track/${encodeURIComponent(trackingCode)}`,
  )

  return response.data
}

// Mengambil katalog laporan publik dengan pencarian dan pagination.
export const getPublicReports = async (search = '', page = 1) => {
  const response = await api.get('/reports/public', {
    params: {
      q: search,
      page,
    },
  })

  return response.data
}

// Mengambil detail laporan publik berdasarkan ID.
export const getPublicReportById = async (id) => {
  const response = await api.get(`/reports/public/${encodeURIComponent(id)}`)
  return response.data
}
