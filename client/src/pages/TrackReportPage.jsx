
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { trackReport } from '../services/reportService'

const statusConfig = {
  PENDING: {
    label: 'Menunggu Diproses',
    color: 'bg-amber-50 text-amber-800 border-amber-200',
    description: 'Laporan sudah diterima dan menunggu penanganan.',
  },
  IN_PROGRESS: {
    label: 'Sedang Diproses',
    color: 'bg-blue-50 text-blue-800 border-blue-200',
    description: 'Laporan sedang ditindaklanjuti.',
  },
  COMPLETED: {
    label: 'Selesai',
    color: 'bg-green-50 text-green-800 border-green-200',
    description: 'Penanganan laporan telah diselesaikan.',
  },
  REJECTED: {
    label: 'Ditolak',
    color: 'bg-red-50 text-red-800 border-red-200',
    description: 'Laporan tidak dapat ditindaklanjuti.',
  },
}

function formatDate(date) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

function TrackReportPage() {
  const [trackingCode, setTrackingCode] = useState('')
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!trackingCode.trim()) {
      setError('Masukkan kode pelacakan terlebih dahulu.')
      setReport(null)
      return
    }

    setLoading(true)
    setError('')
    setReport(null)

    try {
      const response = await trackReport(trackingCode.trim())
      setReport(response.data)
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Terjadi kesalahan saat mencari laporan. Silakan coba lagi.',
      )
    } finally {
      setLoading(false)
    }
  }

  const status = report ? statusConfig[report.status] : null

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-slate-200 bg-paper">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-civic-900 text-lg font-bold text-white">
              L
            </span>
            <span className="text-lg font-bold tracking-tight text-civic-950">
              Lapor! Pontianak
            </span>
          </Link>

          <Link
            to="/"
            className="text-sm font-semibold text-civic-900 transition hover:text-civic-700"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-civic-700">
            Pelacakan Laporan
          </p>

          <h1 className="font-display text-4xl leading-tight text-civic-950 sm:text-5xl">
            Periksa status laporan kamu.
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted">
            Masukkan kode pelacakan yang diperoleh setelah mengirim laporan
            untuk melihat perkembangan penanganannya.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <label
            htmlFor="trackingCode"
            className="mb-2 block text-sm font-bold text-ink"
          >
            Kode pelacakan
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="trackingCode"
              type="text"
              value={trackingCode}
              onChange={(event) => setTrackingCode(event.target.value)}
              placeholder="Masukkan kode laporan"
              className="min-w-0 flex-1 border border-slate-300 bg-paper px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-civic-700 focus:ring-2 focus:ring-civic-100"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-civic-900 px-7 py-3 text-sm font-bold text-white transition hover:bg-civic-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Mencari...' : 'Lacak Laporan'}
            </button>
          </div>

          <p className="mt-3 text-xs text-muted">
            Gunakan kode pelacakan yang tertera pada detail laporan kamu.
          </p>
        </form>

        {error && (
          <div
            role="alert"
            className="mt-6 border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {report && (
          <section className="mt-10 border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    Hasil Pelacakan
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-civic-950">
                    {report.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    {report.trackingCode}
                  </p>
                </div>

                {status && (
                  <span
                    className={`inline-flex w-fit border px-3 py-2 text-xs font-bold ${status.color}`}
                  >
                    {status.label}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Informasi Laporan
                </p>

                <dl className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted">Kategori</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">
                      {report.category}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted">Lokasi</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">
                      {report.location}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted">Tanggal laporan</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">
                      {formatDate(report.createdAt)}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted">Terakhir diperbarui</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">
                      {formatDate(report.updatedAt)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Deskripsi
                </p>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink">
                  {report.description}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Status Penanganan
                </p>

                <p className="mt-3 text-sm font-semibold text-ink">
                  {status?.description || 'Status laporan belum tersedia.'}
                </p>

                {report.handlingNote && (
                  <div className="mt-4 bg-surface p-4">
                    <p className="text-xs font-bold text-muted">
                      Catatan penanganan
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink">
                      {report.handlingNote}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <p className="mt-10 text-center text-xs leading-relaxed text-muted">
          Lapor! Pontianak merupakan proyek simulasi akademik dan bukan layanan
          resmi pemerintah.
        </p>
      </main>
    </div>
  )
}

export default TrackReportPage

