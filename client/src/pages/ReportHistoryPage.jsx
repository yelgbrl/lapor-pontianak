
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

  const statusLabels = {
    PENDING: 'Menunggu',
    IN_PROGRESS: 'Sedang Diproses',
    COMPLETED: 'Selesai',
    REJECTED: 'Ditolak',
  }

  const statusColors = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    IN_PROGRESS: 'bg-blue-100 text-blue-700',
    COMPLETED: 'bg-green-100 text-green-700',
    REJECTED: 'bg-red-100 text-red-700',
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="font-semibold text-blue-700">
          ← Kembali ke Beranda
        </Link>

        <div className="mb-8 mt-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Riwayat Laporan
          </h1>
          <p className="mt-2 text-slate-500">
            Pantau perkembangan laporan yang telah kamu kirim.
          </p>
        </div>

        {loading && (
          <p className="text-slate-500">Memuat laporan...</p>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && reports.length === 0 && (
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-800">
              Belum Ada Laporan
            </h2>
            <p className="mt-2 text-slate-500">
              Kamu belum pernah mengirim laporan.
            </p>
            <Link
              to="/reports/create"
              className="mt-5 inline-block rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Buat Laporan
            </Link>
          </div>
        )}

        <div className="space-y-4">
          {reports.map((report) => (
            <article
              key={report.id}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row">
                <div>
                  <p className="text-sm text-slate-500">
                    {report.category.name}
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-800">
                    {report.title}
                  </h2>
                </div>

                <span
                  className={`h-fit w-fit rounded-full px-3 py-1 text-sm font-semibold ${
                    statusColors[report.status]
                  }`}
                >
                  {statusLabels[report.status]}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                Lokasi: {report.location}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Kode: {report.trackingCode}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Tanggal:{' '}
                {new Date(report.createdAt).toLocaleDateString('id-ID')}
              </p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  to={`/reports/${report.id}`}
                  className="inline-block rounded-xl bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800"
                >
                  Lihat Detail →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

export default ReportHistoryPage

