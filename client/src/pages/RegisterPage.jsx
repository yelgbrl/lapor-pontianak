
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../services/authService'

const heroImageUrl =
  'https://img.cnt.traveloka.com/tvlk/blog/2024/02/Wisata-Pontianak-Traveloka-Xperience.webp'

function RegisterPage() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await registerUser(formData)
      navigate('/login')
    } catch (error) {
      setError(
        error.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-paper lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      {/* Panel visual */}
      <section className="relative hidden min-h-screen overflow-hidden bg-civic-950 lg:order-2 lg:block">
        <img
          src={heroImageUrl}
          alt="Pemandangan Kota Pontianak"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-civic-950 via-civic-950/55 to-civic-950/20" />

        <div className="relative z-10 flex min-h-screen flex-col justify-between p-12 xl:p-16">
          <Link to="/" className="w-fit text-2xl font-bold tracking-tight text-white">
            Lapor<span className="text-blue-300">!</span> Pontianak
          </Link>

          <div className="max-w-xl pb-8">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
              Mulai dari satu langkah
            </p>

            <h1 className="font-display text-5xl leading-tight text-white xl:text-6xl">
              Kepedulianmu punya tempat untuk disampaikan.
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
              Bergabunglah dan mulai catat hal-hal di sekitar kita yang
              membutuhkan perhatian.
            </p>

            <div className="mt-12 border-t border-white/20 pt-5">
              <p className="text-sm text-white/60">
                Bersama menjaga lingkungan Kota Pontianak.
              </p>
            </div>
          </div>

          <p className="text-xs text-white/50">
            Foto: Traveloka
          </p>
        </div>
      </section>

      {/* Form registrasi */}
      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-10 lg:order-1 lg:px-14">
        <div className="w-full max-w-md">
          <div className="mb-12 flex items-center justify-between lg:hidden">
            <Link to="/" className="text-xl font-bold tracking-tight text-civic-900">
              Lapor<span className="text-civic-700">!</span> Pontianak
            </Link>

            <Link
              to="/"
              className="text-sm font-semibold text-muted transition hover:text-civic-900"
            >
              Beranda
            </Link>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-civic-700">
              Bergabung bersama kami
            </p>

            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
              Buat akun baru.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Mulai berkontribusi dengan menyampaikan laporan untuk
              lingkungan sekitarmu.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-9 space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Nama lengkap
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-lg border border-[#DCE2E7] bg-white px-4 py-3.5 text-ink placeholder:text-gray-400 transition focus:border-civic-700 focus:outline-none focus:ring-2 focus:ring-civic-700/10"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Alamat email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="nama@email.com"
                className="w-full rounded-lg border border-[#DCE2E7] bg-white px-4 py-3.5 text-ink placeholder:text-gray-400 transition focus:border-civic-700 focus:outline-none focus:ring-2 focus:ring-civic-700/10"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  placeholder="Minimal 8 karakter"
                  className="w-full rounded-lg border border-[#DCE2E7] bg-white px-4 py-3.5 pr-20 text-ink placeholder:text-gray-400 transition focus:border-civic-700 focus:outline-none focus:ring-2 focus:ring-civic-700/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-4 text-sm font-semibold text-civic-700 hover:text-civic-950"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPassword ? 'Sembunyikan' : 'Lihat'}
                </button>
              </div>

              <p className="mt-2 text-xs text-muted">
                Gunakan minimal 8 karakter untuk password akunmu.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-civic-900 px-5 py-3.5 font-semibold text-white transition hover:bg-civic-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Memproses...' : 'Buat akun'}
            </button>
          </form>

          <div className="mt-8 border-t border-[#DCE2E7] pt-7">
            <p className="text-center text-sm text-muted">
              Sudah punya akun?{' '}
              <Link
                to="/login"
                className="font-bold text-civic-700 transition hover:text-civic-950"
              >
                Masuk sekarang
              </Link>
            </p>
          </div>

          <Link
            to="/"
            className="mt-8 block text-center text-sm font-semibold text-muted transition hover:text-civic-900"
          >
            ← Kembali ke beranda
          </Link>

          <p className="mt-10 text-center text-xs leading-relaxed text-muted">
            Lapor! Pontianak merupakan proyek simulasi akademik,
            bukan layanan resmi pemerintah.
          </p>
        </div>
      </section>
    </main>
  )
}

export default RegisterPage

