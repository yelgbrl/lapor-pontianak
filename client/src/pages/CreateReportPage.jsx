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
  const [photoPreview, setPhotoPreview] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

const handlePhotoChange = (event) => {
  const selectedFile = event.target.files[0] || null

  setPhoto(selectedFile)

  if (selectedFile) {
    const reader = new FileReader()

    reader.onload = () => {
      setPhotoPreview(reader.result)
    }

    reader.readAsDataURL(selectedFile)
  } else {
    setPhotoPreview('')
  }
}

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!photo) {
      setError('Foto bukti wajib diunggah.')
      return
    }

    setLoading(true)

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

  const inputClass =
    'w-full rounded-lg border border-[#DCE2E7] bg-white px-4 py-3.5 text-ink placeholder:text-gray-400 transition focus:border-civic-700 focus:outline-none focus:ring-2 focus:ring-civic-700/10'

  const labelClass =
    'mb-2 block text-sm font-semibold text-ink'

  return (
    <main className="min-h-screen bg-paper">
      {/* Header */}
      <header className="border-b border-[#DCE2E7] bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-xl font-bold tracking-tight text-civic-900">
            Lapor<span className="text-civic-700">!</span> Pontianak
          </Link>

          <Link
            to="/"
            className="text-sm font-semibold text-muted transition hover:text-civic-900"
          >
            ← Kembali ke beranda
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-20">
        {/* Pengantar */}
        <section className="lg:sticky lg:top-12 lg:self-start">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-civic-700">
            Suara untuk kota
          </p>

          <h1 className="font-display text-5xl leading-tight text-ink sm:text-6xl">
            Sampaikan apa yang perlu diperbaiki.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Temukan masalah di lingkungan sekitarmu? Ceritakan kepada kami
            agar kondisi tersebut dapat dicatat dan ditindaklanjuti dalam
            simulasi pelaporan ini.
          </p>

          <div className="mt-10 border-t border-[#DCE2E7] pt-6">
            <p className="text-sm font-bold text-ink">
              Sebelum mengirim laporan
            </p>

            <ul className="mt-5 space-y-4">
              <li className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="font-bold text-civic-700">01</span>
                Jelaskan masalah secara spesifik dan mudah dipahami.
              </li>

              <li className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="font-bold text-civic-700">02</span>
                Cantumkan lokasi yang jelas agar mudah ditemukan.
              </li>

              <li className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="font-bold text-civic-700">03</span>
                Sertakan foto sebagai bukti kondisi di lapangan.
              </li>
            </ul>
          </div>

          <p className="mt-10 text-xs leading-relaxed text-muted">
            Lapor! Pontianak adalah proyek simulasi akademik,
            bukan layanan resmi pemerintah.
          </p>
        </section>

        {/* Formulir */}
        <section className="rounded-xl border border-[#DCE2E7] bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-8 border-b border-[#DCE2E7] pb-6">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-civic-700">
              Formulir pelaporan
            </p>

            <h2 className="mt-2 font-display text-3xl text-ink">
              Detail laporan
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Isi informasi berikut dengan lengkap.
              Kolom bertanda wajib diisi.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-7 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Informasi utama */}
            <div>
              <label htmlFor="title" className={labelClass}>
                Judul laporan <span className="text-danger">*</span>
              </label>

              <input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Contoh: Jalan berlubang di Jalan Ahmad Yani"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="categoryId" className={labelClass}>
                Kategori laporan <span className="text-danger">*</span>
              </label>

              <select
                id="categoryId"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                required
                className={`${inputClass} ${!formData.categoryId ? 'text-muted' : ''}`}
              >
                <option value="">Pilih kategori yang sesuai</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="description" className={labelClass}>
                Deskripsi kerusakan <span className="text-danger">*</span>
              </label>

              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Ceritakan kondisi kerusakan, dampaknya, dan informasi lain yang membantu..."
                className={`${inputClass} resize-y`}
              />

              <p className="mt-2 text-xs text-muted">
                Gunakan deskripsi yang jelas agar masalah mudah dipahami.
              </p>
            </div>

            <div>
              <label htmlFor="location" className={labelClass}>
                Lokasi kejadian <span className="text-danger">*</span>
              </label>

              <input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="Contoh: Jalan Ahmad Yani, Pontianak Selatan"
                className={inputClass}
              />
            </div>

            {/* Upload foto */}
            <div>
              <label className={labelClass}>
                Foto bukti <span className="text-danger">*</span>
              </label>

              <label
                htmlFor="photo"
                className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#C9D5DF] bg-[#F7F9FA] px-5 py-8 text-center transition hover:border-civic-700 hover:bg-civic-100/40"
              >
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-civic-100 text-civic-900">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 16V4m0 0L7 9m5-5 5 5M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"
                    />
                  </svg>
                </span>

                <span className="text-sm font-bold text-civic-900">
                  Pilih foto dari perangkat
                </span>

                <span className="mt-2 text-xs text-muted">
                  JPG, PNG, atau WEBP · Maksimal 5 MB
                </span>

                <input
                  id="photo"
                  name="photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  required
                  className="sr-only"
                />
              </label>

              {photo && (
                <div className="mt-4 overflow-hidden rounded-lg border border-[#DCE2E7]">
                  {photoPreview && (
                    <img
                      src={photoPreview}
                      alt="Pratinjau foto laporan"
                      className="max-h-64 w-full bg-surface object-contain"
                    />
                  )}

                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {photo.name}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {(photo.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPhoto(null)}
                      className="shrink-0 text-sm font-semibold text-danger hover:underline"
                    >
                      Hapus foto
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#DCE2E7] pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-civic-900 px-5 py-3.5 font-semibold text-white transition hover:bg-civic-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Mengirim laporan...' : 'Kirim laporan'}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-muted">
                Pastikan informasi yang kamu masukkan sudah benar
                sebelum mengirim laporan.
              </p>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export default CreateReportPage

