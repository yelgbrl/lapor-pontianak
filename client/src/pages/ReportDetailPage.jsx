
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'
import { getReportById } from '../services/reportService'

function ReportDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()

  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const isAdmin = user?.role === 'ADMIN'
  const backPath = isAdmin ? '/admin' : '/reports'
  const backLabel = isAdmin
    ? 'Kembali ke Dashboard Admin'
    : 'Kembali ke Riwayat Laporan'

  useEffect(() => {
    let active = true

    const fetchReport = async () => {
      try {
        const response = await getReportById(id)

        if (active) {
          setReport(response.data)
        }
      } catch (error) {
        if (active) {
          setError(
            error.response?.data?.message ||
              'Gagal mengambil detail laporan.',
          )
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchReport()

    return () => {
      active = false
    }
  }, [id])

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
    new Date(date).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

  const status = report
    ? statusConfig[report.status] || {
        label: report.status,
        style: 'bg-surface text-muted border-[#DCE2E7]',
        marker: 'bg-muted',
      }
    : null

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-[#DCE2E7]">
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
            to={backPath}
            className="text-sm font-semibold text-civic-900 transition-colors hover:text-civic-700"
          >
            <span aria-hidden="true">← </span>
            <span className="hidden sm:inline">{backLabel}</span>
            <span className="sm:hidden">Kembali</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <section className="mb-9 border-b border-[#DCE2E7] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-civic-700">
            {isAdmin ? 'Panel admin / Detail laporan' : 'Laporan saya / Detail'}
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Detail Laporan
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Informasi lengkap mengenai laporan, status penanganan, dan
            data yang dikirimkan.
          </p>
        </section>

        {loading && (
          <div className="border-y border-[#DCE2E7] py-16 text-center">
            <p className="text-sm text-muted">Memuat detail laporan...</p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
          >
            <p className="font-bold">Detail laporan tidak dapat dimuat</p>
            <p className="mt-1">{error}</p>
            <Link
              to={backPath}
              className="mt-4 inline-block font-bold underline"
            >
              Kembali
            </Link>
          </div>
        )}

        {!loading && !error && report && (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
            <div className="min-w-0">
              <article>
                <div className="flex flex-col justify-between gap-4 border-b border-[#DCE2E7] pb-6 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-civic-700">
                      {report.category?.name || 'Kategori tidak tersedia'}
                    </p>
                    <h2 className="mt-2 break-words font-display text-3xl leading-tight text-ink sm:text-4xl">
                      {report.title}
                    </h2>
                  </div>

                  <span
                    className={`inline-flex w-fit shrink-0 items-center gap-2 border px-3 py-2 text-xs font-bold ${status.style}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${status.marker}`} />
                    {status.label}
                  </span>
                </div>

                {report.photoUrl && (
                  <figure className="mt-7">
                    <img
                      src={report.photoUrl}
                      alt={`Foto laporan ${report.title}`}
                      className="max-h-[520px] w-full bg-surface object-contain"
                    />
                    <figcaption className="mt-2 text-xs text-muted">
                      Foto yang dilampirkan pada laporan
                    </figcaption>
                  </figure>
                )}

                <section className="mt-9">
                  <h3 className="border-b border-[#DCE2E7] pb-3 text-sm font-bold uppercase tracking-[0.12em] text-ink">
                    Deskripsi laporan
                  </h3>
                  <p className="mt-4 whitespace-pre-line text-base leading-8 text-[#465461]">
                    {report.description}
                  </p>
                </section>

                <section className="mt-9">
                  <h3 className="border-b border-[#DCE2E7] pb-3 text-sm font-bold uppercase tracking-[0.12em] text-ink">
                    Lokasi kejadian
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#465461]">
                    {report.location}
                  </p>
                </section>

                <section className="mt-9">
                  <h3 className="border-b border-[#DCE2E7] pb-3 text-sm font-bold uppercase tracking-[0.12em] text-ink">
                    Catatan penanganan
                  </h3>
                  {report.handlingNote ? (
                    <p className="mt-4 whitespace-pre-line text-base leading-8 text-[#465461]">
                      {report.handlingNote}
                    </p>
                  ) : (
                    <p className="mt-4 border-l-2 border-amber-400 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                      Belum ada catatan penanganan untuk laporan ini.
                    </p>
                  )}
                </section>
              </article>
            </div>

            <aside className="space-y-5">
              <section className="border border-[#DCE2E7] bg-white p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted">
                  Kode pelacakan
                </p>
                <p className="mt-3 break-all font-mono text-lg font-bold tracking-wide text-civic-900">
                  {report.trackingCode}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  Simpan kode ini untuk memudahkan pencarian laporan.
                </p>
              </section>

              <section className="border border-[#DCE2E7] bg-white p-5 sm:p-6">
                <h3 className="text-sm font-bold text-ink">
                  Informasi laporan
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs text-muted">Tanggal dibuat</p>
                    <p className="mt-1 text-sm font-semibold leading-relaxed text-ink">
                      {formatDate(report.createdAt)}
                    </p>
                  </div>

                  <div className="border-t border-[#E8ECEF] pt-4">
                    <p className="text-xs text-muted">Status saat ini</p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {status.label}
                    </p>
                  </div>
                </div>
              </section>

              {isAdmin && (
                <section className="border border-[#DCE2E7] bg-[#F1F4F6] p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-civic-700">
                    Informasi pelapor
                  </p>

                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-xs text-muted">Nama</p>
                      <p className="mt-1 break-words text-sm font-semibold text-ink">
                        {report.user?.name || 'Tidak tersedia'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Email</p>
                      <p className="mt-1 break-all text-sm font-semibold text-ink">
                        {report.user?.email || 'Tidak tersedia'}
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center justify-between bg-civic-900 px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-civic-700"
                >
                  Kelola laporan
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </aside>
          </div>
        )}

        <footer className="mt-14 flex flex-col justify-between gap-2 border-t border-[#DCE2E7] pt-5 text-xs text-muted sm:flex-row">
          <p>Lapor! Pontianak — Simulasi platform pelaporan warga.</p>
          <p>Bukan layanan resmi pemerintah.</p>
        </footer>
      </div>
    </main>
  )
}

export default ReportDetailPage

