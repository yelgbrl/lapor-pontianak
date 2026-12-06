
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublicReports } from '../services/reportService'

const statusConfig = {
  PENDING: {
    label: 'Menunggu',
    style: 'bg-amber-50 text-amber-800 border-amber-200',
    marker: 'bg-amber-500',
  },
  IN_PROGRESS: {
    label: 'Sedang Diproses',
    style: 'bg-blue-50 text-blue-800 border-blue-200',
    marker: 'bg-blue-600',
  },
  COMPLETED: {
    label: 'Selesai',
    style: 'bg-green-50 text-green-800 border-green-200',
    marker: 'bg-green-600',
  },
}

const formatDate = (date) =>
  new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

function TrackReportPage() {
  const [reports, setReports] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    totalPages: 0,
    limit: 9,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const fetchReports = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await getPublicReports(search, page)

        if (active) {
          setReports(response.data || [])
          setPagination(
            response.pagination || {
              page: 1,
              total: 0,
              totalPages: 0,
              limit: 9,
            },
          )
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              'Gagal mengambil daftar laporan publik.',
          )
          setReports([])
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchReports()

    return () => {
      active = false
    }
  }, [search, page])

  const handleSearch = (event) => {
    event.preventDefault()
    setPage(1)
    setSearch(searchInput.trim())
  }

  const handleResetSearch = () => {
    setSearchInput('')
    setSearch('')
    setPage(1)
  }

  const pages = Array.from(
    { length: pagination.totalPages },
    (_, index) => index + 1,
  )

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-[#DCE2E7] bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-civic-900 text-sm font-bold text-white">
              LP
            </span>
            <span className="text-lg font-bold tracking-tight text-ink">
              Lapor<span className="text-civic-700">!</span>
              <span className="ml-1 font-normal text-muted">Pontianak</span>
            </span>
          </Link>

          <Link
            to="/"
            className="text-sm font-semibold text-civic-900 transition-colors hover:text-civic-700"
          >
            <span aria-hidden="true">← </span>
            <span className="hidden sm:inline">Kembali ke beranda</span>
            <span className="sm:hidden">Beranda</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <section className="border-b border-[#DCE2E7] pb-9">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-civic-700">
            Transparansi / Laporan publik
          </p>

          <h1 className="max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">
            Laporan warga, perkembangan untuk semua.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Lihat berbagai laporan fasilitas publik di Pontianak dan pantau
            perkembangan penanganannya secara terbuka.
          </p>
        </section>

        <section className="border-b border-[#DCE2E7] py-7">
          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="public-report-search" className="sr-only">
              Cari laporan berdasarkan kata kunci
            </label>
            <input
              id="public-report-search"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Cari judul, deskripsi, lokasi, atau kategori..."
              className="min-w-0 flex-1 border border-slate-300 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-civic-700 focus:ring-2 focus:ring-civic-100"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-civic-900 px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-civic-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cari laporan
            </button>

            {search && (
              <button
                type="button"
                onClick={handleResetSearch}
                className="border border-slate-300 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                Reset
              </button>
            )}
          </form>
        </section>

        <section className="pt-9">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                Arsip keterbukaan
              </p>
              <h2 className="mt-1 font-display text-2xl text-ink sm:text-3xl">
                Daftar laporan
              </h2>
            </div>

            {!loading && !error && (
              <p className="text-sm text-muted">
                {pagination.total} laporan ditemukan
              </p>
            )}
          </div>

          {loading && (
            <div className="border-y border-[#DCE2E7] py-16 text-center">
              <p className="text-sm text-muted">Memuat laporan publik...</p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
            >
              <p className="font-bold">Laporan tidak dapat dimuat</p>
              <p className="mt-1">{error}</p>
            </div>
          )}

          {!loading && !error && reports.length === 0 && (
            <div className="border-y border-[#DCE2E7] py-16 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-civic-700">
                Tidak ada hasil
              </p>
              <h3 className="mt-3 font-display text-3xl text-ink">
                Laporan belum ditemukan.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                Coba gunakan kata kunci lain atau hapus pencarian untuk melihat
                seluruh laporan publik.
              </p>
              {search && (
                <button
                  type="button"
                  onClick={handleResetSearch}
                  className="mt-6 bg-civic-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-civic-700"
                >
                  Tampilkan semua laporan
                </button>
              )}
            </div>
          )}

          {!loading && !error && reports.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reports.map((report) => {
                const status = statusConfig[report.status] || {
                  label: report.status,
                  style: 'border-slate-200 bg-surface text-muted',
                  marker: 'bg-muted',
                }

                return (
                  <article
                    key={report.id}
                    className="group flex min-w-0 flex-col border border-[#DCE2E7] bg-white transition-shadow hover:shadow-md"
                  >
                    {report.photoUrl ? (
                      <img
                        src={report.photoUrl}
                        alt={`Foto ${report.title}`}
                        loading="lazy"
                        className="h-52 w-full bg-surface object-cover"
                      />
                    ) : (
                      <div className="flex h-52 items-center justify-center bg-surface text-sm text-muted">
                        Foto tidak tersedia
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-bold uppercase tracking-[0.12em] text-civic-700">
                          {report.category?.name || 'Kategori tidak tersedia'}
                        </span>

                        <span
                          className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] font-bold ${status.style}`}
                        >
                          <span className={`h-2 w-2 rounded-full ${status.marker}`} />
                          {status.label}
                        </span>
                      </div>

                      <h3 className="mt-3 break-words font-display text-2xl leading-snug text-ink transition-colors group-hover:text-civic-900">
                        {report.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                        {report.description}
                      </p>

                      <div className="mt-5 space-y-2 border-t border-[#E8ECEF] pt-4 text-xs text-muted">
                        <p className="flex items-start gap-2">
                          <span aria-hidden="true">⌖</span>
                          <span className="break-words">{report.location}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <span aria-hidden="true">◷</span>
                          {formatDate(report.createdAt)}
                        </p>
                      </div>

                      <Link
                        to={`/track/${report.id}`}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-civic-900 transition-colors hover:text-civic-700"
                      >
                        Lihat detail laporan
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

          {!loading && !error && pagination.totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman laporan"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
                className="border border-[#DCE2E7] px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
              >
                Sebelumnya
              </button>

              {pages.map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  aria-current={pageNumber === page ? 'page' : undefined}
                  className={`min-w-10 border px-3 py-2 text-sm font-bold transition-colors ${
                    pageNumber === page
                      ? 'border-civic-900 bg-civic-900 text-white'
                      : 'border-[#DCE2E7] text-ink hover:bg-surface'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setPage((current) =>
                    Math.min(pagination.totalPages, current + 1),
                  )
                }
                disabled={page === pagination.totalPages}
                className="border border-[#DCE2E7] px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
              >
                Berikutnya
              </button>
            </nav>
          )}
        </section>

        <footer className="mt-14 flex flex-col justify-between gap-2 border-t border-[#DCE2E2] pt-5 text-xs text-muted sm:flex-row">
          <p>Lapor! Pontianak — Simulasi platform pelaporan warga.</p>
          <p>Bukan layanan resmi pemerintah.</p>
        </footer>
      </div>
    </main>
  )
}

export default TrackReportPage

