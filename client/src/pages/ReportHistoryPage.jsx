
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyReports } from '../services/reportService'

function ReportHistoryPage() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await getMyReports()
        setReports(response.data)
      } catch (error) {
        setError(
          error.response?.data?.message ||
            'Gagal mengambil riwayat laporan.',
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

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
    REJECTED: {
      label: 'Ditolak',
      style: 'bg-red-50 text-red-800 border-red-200',
      marker: 'bg-red-600',
    },
  }

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  const summary = [
    { label: 'Semua laporan', value: reports.length },
    {
      label: 'Menunggu',
      value: reports.filter((report) => report.status === 'PENDING').length,
    },
    {
      label: 'Diproses',
      value: reports.filter((report) => report.status === 'IN_PROGRESS').length,
    },
    {
      label: 'Selesai',
      value: reports.filter((report) => report.status === 'COMPLETED').length,
    },
  ]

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
            Ruang pribadi / Aktivitas
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
                Setiap laporan punya <span className="text-civic-900">perkembangan.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Pantau laporan yang telah kamu kirim dan lihat bagaimana
                perkembangannya dari waktu ke waktu.
              </p>
            </div>

            <Link
              to="/reports/create"
              className="inline-flex w-fit items-center gap-3 bg-civic-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-civic-700"
            >
              Buat laporan baru
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        {!loading && !error && (
          <section
            aria-label="Ringkasan laporan"
            className="grid grid-cols-2 border-b border-[#DCE2E7] py-7 sm:grid-cols-4"
          >
            {summary.map((item, index) => (
              <div
                key={item.label}
                className={`py-2 ${
                  index > 0 ? 'border-l border-[#DCE2E7] pl-5 sm:pl-7' : ''
                }`}
              >
                <p className="font-display text-3xl text-civic-900 sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-muted sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </section>
        )}

        <section className="pt-9">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                Arsip aktivitas
              </p>
              <h2 className="mt-1 font-display text-2xl text-ink sm:text-3xl">
                Riwayat laporan
              </h2>
            </div>
            {!loading && !error && (
              <p className="text-sm text-muted">
                {reports.length} laporan
              </p>
            )}
          </div>

          {loading && (
            <div className="border-y border-[#DCE2E7] py-16 text-center">
              <p className="text-sm text-muted">Memuat riwayat laporan...</p>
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
                Belum ada aktivitas
              </p>
              <h3 className="mt-3 font-display text-3xl text-ink">
                Mulai dari satu laporan.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                Temukan masalah fasilitas publik di sekitarmu dan bantu
                mencatatnya agar dapat ditindaklanjuti.
              </p>
              <Link
                to="/reports/create"
                className="mt-7 inline-flex bg-civic-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-civic-700"
              >
                Buat laporan pertama <span className="ml-3">↗</span>
              </Link>
            </div>
          )}

          {!loading && !error && reports.length > 0 && (
            <div className="divide-y divide-[#DCE2E7] border-y border-[#DCE2E7]">
              {reports.map((report, index) => {
                const status = statusConfig[report.status] || {
                  label: report.status,
                  style: 'bg-surface text-muted border-[#DCE2E7]',
                  marker: 'bg-muted',
                }

                return (
                  <article
                    key={report.id}
                    className="group grid gap-5 py-6 transition-colors sm:grid-cols-[56px_1fr] sm:gap-7 sm:py-8"
                  >
                    <div className="hidden pt-1 sm:block">
                      <span className="font-display text-2xl text-[#AAB5BE]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase tracking-[0.12em] text-civic-700">
                            {report.category?.name || 'Kategori tidak tersedia'}
                          </p>
                          <h3 className="mt-2 break-words font-display text-2xl leading-snug text-ink transition-colors group-hover:text-civic-900 sm:text-3xl">
                            {report.title}
                          </h3>
                        </div>

                        <span
                          className={`inline-flex w-fit shrink-0 items-center gap-2 border px-3 py-1.5 text-xs font-bold ${status.style}`}
                        >
                          <span className={`h-2 w-2 rounded-full ${status.marker}`} />
                          {status.label}
                        </span>
                      </div>

                      <div className="mt-5 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-7">
                        <p className="flex items-start gap-2">
                          <span aria-hidden="true">⌖</span>
                          <span className="break-words">{report.location}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <span aria-hidden="true">◷</span>
                          {formatDate(report.createdAt)}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#E8ECEF] pt-4 sm:flex-row sm:items-center">
                        <p className="text-xs text-muted">
                          Kode pelacakan:{' '}
                          <span className="font-bold tracking-wide text-ink">
                            {report.trackingCode}
                          </span>
                        </p>

                        <Link
                          to={`/reports/${report.id}`}
                          className="inline-flex w-fit items-center gap-2 text-sm font-bold text-civic-900 transition-colors hover:text-civic-700"
                        >
                          Lihat perkembangan
                          <span
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-[#DCE2E7] pt-5 text-xs text-muted sm:flex-row">
          <p>Lapor! Pontianak — Simulasi platform pelaporan warga.</p>
          <p>Bukan layanan resmi pemerintah.</p>
        </footer>
      </div>
    </main>
  )
}

export default ReportHistoryPage

