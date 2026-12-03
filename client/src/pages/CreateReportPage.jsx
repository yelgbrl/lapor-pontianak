
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCategories, createReport } from '../services/reportService'

function CreateReportPage() {
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    categoryId: '',
  })
  const [photo, setPhoto] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Mengambil daftar kategori dari backend.
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories()
        setCategories(response.data)
      } catch {
        setError('Gagal mengambil kategori laporan.')
      }
    }

    fetchCategories()
  }, [])

  // Menangani perubahan input teks.
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  // Menangani pemilihan file foto.
  const handlePhotoChange = (event) => {
    setPhoto(event.target.files[0] || null)
  }

  // Mengirim laporan beserta foto ke backend.
  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!photo) {
      setError('Foto bukti wajib diunggah.')
      return
    }

    setLoading(true)

    // FormData digunakan untuk mengirim teks dan file sekaligus.
    const reportData = new FormData()
    reportData.append('title', formData.title)
    reportData.append('description', formData.description)
    reportData.append('location', formData.location)
    reportData.append('categoryId', formData.categoryId)
    reportData.append('photo', photo)

    try {
      await createReport(reportData)
      navigate('/')
    } catch (error) {
      setError(
        error.response?.data?.message || 'Gagal mengirim laporan.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
        <Link to="/" className="font-semibold text-blue-700">
          ← Kembali ke Beranda
        </Link>

        <h1 className="mt-8 text-3xl font-bold text-slate-800">
          Buat Laporan
        </h1>

        <p className="mt-2 text-slate-500">
          Sampaikan kerusakan infrastruktur yang kamu temukan.
        </p>

        {error && (
          <div className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="title" className="mb-2 block font-medium">
              Judul Laporan
            </label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="Contoh: Jalan berlubang"
            />
          </div>

          <div>
            <label htmlFor="categoryId" className="mb-2 block font-medium">
              Kategori
            </label>
            <select
              id="categoryId"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            >
              <option value="">Pilih kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block font-medium">
              Deskripsi Kerusakan
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="Jelaskan kondisi kerusakan..."
            />
          </div>

          <div>
            <label htmlFor="location" className="mb-2 block font-medium">
              Lokasi Kejadian
            </label>
            <input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="Contoh: Jalan Ahmad Yani, Pontianak"
            />
          </div>

          <div>
            <label htmlFor="photo" className="mb-2 block font-medium">
              Foto Bukti
            </label>
            <input
              id="photo"
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />
            <p className="mt-2 text-xs text-slate-500">
              Format JPG, PNG, atau WEBP. Ukuran maksimal 5 MB.
            </p>
            {photo && (
              <p className="mt-2 text-sm text-green-700">
                Foto dipilih: {photo.name}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {loading ? 'Mengirim...' : 'Kirim Laporan'}
          </button>
        </form>
      </div>
    </main>
  )
}

export default CreateReportPage

