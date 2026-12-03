
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getReportById } from '../services/reportService'

function ReportDetailPage() {
  const { id } = useParams()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await getReportById(id)
        setReport(response.data)
      } catch (error) {
        setError(
          error.response?.data?.message || 'Gagal mengambil detail laporan.',
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReport()
  }, [id])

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
      <div className="mx-auto max-w-3xl">
        <Link
          to="/reports"
          className="font-semibold text-blue-700 hover:text-blue-800"
        >
          ← Kembali ke Riwayat Laporan
        </Link>

        <h1 className="mb-8 mt-8 text-3xl font-bold text-slate-800">
          Detail Laporan
        </h1>

        {loading && (
          <p className="text-slate-500">Memuat detail laporan...</p>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && report && (
          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <p className="text-sm text-slate-500">
                  {report.category?.name}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-800">
                  {report.title}
                </h2>
              </div>

              <span
                className={`h-fit w-fit rounded-full px-3 py-1 text-sm font-semibold ${
                  statusColors[report.status] || 'bg-slate-100 text-slate-700'
                }`}
              >
                {statusLabels[report.status] || report.status}
              </span>
            </div>

            {report.photoUrl && (
              <img
                src={report.photoUrl}
                alt={`Foto laporan ${report.title}`}
                className="mt-6 max-h-96 w-full rounded-xl object-cover"
              />
            )}

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="font-semibold text-slate-800">Deskripsi</h3>
                <p className="mt-2 whitespace-pre-line text-slate-600">
                  {report.description}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">Lokasi</h3>
                <p className="mt-2 text-slate-600">{report.location}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  Kode Pelacakan
                </h3>
                <p className="mt-2 font-mono text-blue-700">
                  {report.trackingCode}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  Catatan Penanganan
                </h3>
                <p className="mt-2 text-slate-600">
                  {report.handlingNote || 'Belum ada catatan penanganan.'}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  Tanggal Laporan
                </h3>
                <p className="mt-2 text-slate-600">
                  {new Date(report.createdAt).toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          </article>
        )}
      </div>
    </main>
  )
}

export default ReportDetailPage

