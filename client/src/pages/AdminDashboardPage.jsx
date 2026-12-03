
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'
import {
  getAllReports,
  updateReportStatus,
} from '../services/reportService'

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

function ReportAdminCard({ report, onUpdated }) {
  const [status, setStatus] = useState(report.status)
  const [handlingNote, setHandlingNote] = useState(
    report.handlingNote || '',
  )
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleUpdate = async () => {
    setSaving(true)
    setMessage('')
    setError('')

    try {
      await updateReportStatus(report.id, status, handlingNote)
      setMessage('Perubahan berhasil disimpan.')
      await onUpdated()
    } catch (error) {
      setError(
        error.response?.data?.message ||
          'Gagal memperbarui laporan.',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-col justify-between gap-3 sm:flex-row">
        <div>
          <p className="text-sm text-slate-500">
            {report.category?.name}
          </p>

          <h2 className="mt-1 text-xl font-bold text-slate-800">
            {report.title}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Pelapor: {report.user?.name} ({report.user?.email})
          </p>
        </div>

        <span
          className={`h-fit w-fit rounded-full px-3 py-1 text-sm font-semibold ${
            statusColors[report.status] || 'bg-slate-100 text-slate-700'
          }`}
        >
          {statusLabels[report.status] || report.status}
        </span>
      </div>

      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p>
          <strong>Lokasi:</strong> {report.location}
        </p>
        <p>
          <strong>Kode:</strong> {report.trackingCode}
        </p>
        <p>
          <strong>Tanggal:</strong>{' '}
          {new Date(report.createdAt).toLocaleString('id-ID')}
        </p>
        <p>
          <strong>Deskripsi:</strong> {report.description}
        </p>
      </div>

      {report.photoUrl && (
        <img
          src={report.photoUrl}
          alt={`Foto laporan ${report.title}`}
          className="mt-5 max-h-64 w-full rounded-xl object-cover"
        />
      )}

      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="font-bold text-slate-800">
          Tindak Lanjut Laporan
        </h3>

        <label className="mt-4 block text-sm font-medium text-slate-700">
          Status Laporan
        </label>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
        >
          <option value="PENDING">Menunggu</option>
          <option value="IN_PROGRESS">Sedang Diproses</option>
          <option value="COMPLETED">Selesai</option>
          <option value="REJECTED">Ditolak</option>
        </select>

        <label className="mt-4 block text-sm font-medium text-slate-700">
          Catatan Penanganan
        </label>

        <textarea
          value={handlingNote}
          onChange={(event) => setHandlingNote(event.target.value)}
          rows="3"
          placeholder="Tuliskan catatan tindak lanjut laporan..."
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
        />

        {message && (
          <p className="mt-3 text-sm text-green-600">{message}</p>
        )}

        {error && (
          <p className="mt-3 text-sm text-red-600">{error}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={handleUpdate}
            disabled={saving}
            className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>

          <Link
            to={`/reports/${report.id}`}
            className="rounded-xl border border-blue-700 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </article>
  )
}

function AdminDashboardPage() {
  const { user, logout } = useAuth()

  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Mengambil laporan dari API ketika dashboard pertama kali dibuka.
  useEffect(() => {
    let active = true

    const fetchReports = async () => {
      try {
        const response = await getAllReports()

        if (active) {
          setReports(response.data)
        }
      } catch (error) {
        if (active) {
          setError(
            error.response?.data?.message ||
              'Gagal mengambil seluruh laporan.',
          )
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
  }, [])

  // Memuat ulang laporan setelah admin memperbarui status.
  const refreshReports = async () => {
    try {
      const response = await getAllReports()
      setReports(response.data)
      setError('')
    } catch (error) {
      setError(
        error.response?.data?.message ||
          'Gagal memuat ulang laporan.',
      )
    }
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold">Silakan Masuk</h1>
          <p className="mt-2 text-slate-500">
            Kamu harus login untuk mengakses dashboard.
          </p>
          <Link
            to="/login"
            className="mt-5 inline-block rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            Masuk
          </Link>
        </div>
      </main>
    )
  }

  if (user.role !== 'ADMIN') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-red-600">
            Akses Ditolak
          </h1>
          <p className="mt-2 text-slate-500">
            Halaman ini hanya dapat diakses oleh ADMIN.
          </p>
          <Link
            to="/"
            className="mt-5 inline-block rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    )
  }

  const totalReports = reports.length

  const pendingReports = reports.filter(
    (report) => report.status === 'PENDING',
  ).length

  const processingReports = reports.filter(
    (report) => report.status === 'IN_PROGRESS',
  ).length

  const completedReports = reports.filter(
    (report) => report.status === 'COMPLETED',
  ).length

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <h1 className="text-2xl font-extrabold text-blue-700">
              Lapor! Pontianak
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Dashboard Administrator
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-700">
              Halo, {user.name}
            </span>

            <button
              onClick={logout}
              className="font-semibold text-red-600 hover:text-red-700"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              Dashboard Admin
            </h2>
            <p className="mt-2 text-slate-500">
              Kelola dan pantau laporan masyarakat Pontianak.
            </p>
          </div>

          <button
            onClick={refreshReports}
            className="rounded-xl border border-blue-700 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
          >
            Muat Ulang
          </button>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Laporan</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-800">
              {totalReports}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Menunggu</p>
            <p className="mt-2 text-3xl font-extrabold text-yellow-600">
              {pendingReports}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Sedang Diproses</p>
            <p className="mt-2 text-3xl font-extrabold text-blue-600">
              {processingReports}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Selesai</p>
            <p className="mt-2 text-3xl font-extrabold text-green-600">
              {completedReports}
            </p>
          </div>
        </div>

        <div className="mb-5">
          <h2 className="text-2xl font-bold text-slate-800">
            Seluruh Laporan
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Daftar laporan yang dikirim oleh masyarakat.
          </p>
        </div>

        {loading && (
          <p className="text-slate-500">Memuat seluruh laporan...</p>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && reports.length === 0 && (
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h3 className="font-bold text-slate-800">
              Belum Ada Laporan
            </h3>
            <p className="mt-2 text-slate-500">
              Belum ada laporan masyarakat yang masuk.
            </p>
          </div>
        )}

        <div className="space-y-5">
          {reports.map((report) => (
            <ReportAdminCard
              key={report.id}
              report={report}
              onUpdated={refreshReports}
            />
          ))}
        </div>
      </div>
    </main>
  )
}

export default AdminDashboardPage

