
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'
import {
  getAllReports,
  updateReportStatus,
} from '../services/reportService'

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

function ReportAdminCard({ report, onUpdated }) {
  const [status, setStatus] = useState(report.status)
  const [handlingNote, setHandlingNote] = useState(
    report.handlingNote || '',
  )
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const currentStatus = statusConfig[report.status] || {
    label: report.status,
    style: 'bg-surface text-muted border-[#DCE2E7]',
    marker: 'bg-muted',
  }

  const formatDate = (date) =>
    new Date(date).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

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
    <article className="border border-[#DCE2E7] bg-white">
      <div className="p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-civic-700">
              {report.category?.name || 'Kategori tidak tersedia'}
            </p>

            <h3 className="mt-2 break-words font-display text-2xl leading-snug text-ink sm:text-3xl">
              {report.title}
            </h3>

            <p className="mt-3 text-sm text-muted">
              Pelapor: <span className="font-semibold text-ink">{report.user?.name || 'Tidak tersedia'}</span>
            </p>
            <p className="mt-1 break-all text-sm text-muted">
              {report.user?.email || 'Email tidak tersedia'}
            </p>
          </div>

          <span
            className={`inline-flex w-fit shrink-0 items-center gap-2 border px-3 py-2 text-xs font-bold ${currentStatus.style}`}
          >
            <span className={`h-2 w-2 rounded-full ${currentStatus.marker}`} />
            {currentStatus.label}
          </span>
        </div>

        {report.photoUrl && (
          <img
            src={report.photoUrl}
            alt={`Foto laporan ${report.title}`}
            className="mt-6 max-h-[360px] w-full bg-surface object-contain"
          />
        )}

        <div className="mt-6 grid gap-5 border-y border-[#E8ECEF] py-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">
              Lokasi
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {report.location}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">
              Kode pelacakan
            </p>
            <p className="mt-2 break-all font-mono text-sm font-semibold text-civic-900">
              {report.trackingCode}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">
              Tanggal laporan
            </p>
            <p className="mt-2 text-sm text-ink">
              {formatDate(report.createdAt)}
            </p>
          </div>
        </div>

        <section className="mt-6">
          <h4 className="text-sm font-bold text-ink">
            Deskripsi laporan
          </h4>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#52606D]">
            {report.description}
          </p>
        </section>

        <section className="mt-7 border-t border-[#DCE2E7] pt-6">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-civic-700">
              Tindak lanjut
            </p>
            <h4 className="mt-1 font-display text-2xl text-ink">
              Perbarui laporan
            </h4>
          </div>

          <div className="grid gap-5">
            <div>
              <label
                htmlFor={`status-${report.id}`}
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Status laporan
              </label>

              <select
                id={`status-${report.id}`}
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="w-full border border-[#C9D2DA] bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-civic-700"
              >
                <option value="PENDING">Menunggu</option>
                <option value="IN_PROGRESS">Sedang Diproses</option>
                <option value="COMPLETED">Selesai</option>
                <option value="REJECTED">Ditolak</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`note-${report.id}`}
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Catatan penanganan
              </label>

              <textarea
                id={`note-${report.id}`}
                value={handlingNote}
                onChange={(event) => setHandlingNote(event.target.value)}
                rows={4}
                placeholder="Tuliskan informasi tindak lanjut laporan..."
                className="w-full resize-y border border-[#C9D2DA] bg-paper px-4 py-3 text-sm leading-relaxed text-ink outline-none transition-colors placeholder:text-[#8A969F] focus:border-civic-700"
              />
            </div>
          </div>

          {message && (
            <p role="status" className="mt-4 text-sm font-semibold text-success">
              {message}
            </p>
          )}

          {error && (
            <p role="alert" className="mt-4 text-sm font-semibold text-danger">
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleUpdate}
              disabled={saving}
              className="bg-civic-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-civic-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>

            <Link
              to={`/reports/${report.id}`}
              className="border border-civic-900 px-5 py-3 text-center text-sm font-bold text-civic-900 transition-colors hover:bg-civic-100"
            >
              Lihat Detail
            </Link>
          </div>
        </section>
      </div>
    </article>
  )
}

function AdminDashboardPage() {
  const { user, logout } = useAuth()

  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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
      <main className="flex min-h-screen items-center justify-center bg-paper px-5">
        <div className="w-full max-w-md border border-[#DCE2E7] bg-white p-8 text-center">
          <h1 className="font-display text-3xl text-ink">
            Silakan Masuk
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Kamu harus login terlebih dahulu untuk mengakses dashboard.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-block bg-civic-900 px-6 py-3 text-sm font-bold text-white hover:bg-civic-700"
          >
            Masuk
          </Link>
        </div>
      </main>
    )
  }

  if (user.role !== 'ADMIN') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-paper px-5">
        <div className="w-full max-w-md border border-[#DCE2E7] bg-white p-8 text-center">
          <h1 className="font-display text-3xl text-danger">
            Akses Ditolak
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Halaman ini hanya dapat diakses oleh administrator.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block bg-civic-900 px-6 py-3 text-sm font-bold text-white hover:bg-civic-700"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    )
  }

  const summary = [
    {
      label: 'Total laporan',
      value: reports.length,
      color: 'text-civic-900',
    },
    {
      label: 'Menunggu',
      value: reports.filter((report) => report.status === 'PENDING').length,
      color: 'text-amber-700',
    },
    {
      label: 'Sedang diproses',
      value: reports.filter((report) => report.status === 'IN_PROGRESS').length,
      color: 'text-civic-700',
    },
    {
      label: 'Selesai',
      value: reports.filter((report) => report.status === 'COMPLETED').length,
      color: 'text-success',
    },
    {
      label: 'Ditolak',
      value: reports.filter((report) => report.status === 'REJECTED').length,
      color: 'text-danger',
    },
  ]

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-[#DCE2E7] bg-paper">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-civic-900 text-sm font-bold text-white">
              LP
            </span>
            <span className="text-lg font-bold tracking-tight text-ink">
              Lapor<span className="text-civic-700">!</span>
              <span className="ml-1 font-normal text-muted">Pontianak</span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-xs text-muted">Administrator</p>
              <p className="text-sm font-bold text-ink">{user.name}</p>
            </div>

            <button
              type="button"
              onClick={logout}
              className="border border-red-200 px-4 py-2 text-sm font-bold text-danger transition-colors hover:bg-red-50"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <section className="flex flex-col justify-between gap-6 border-b border-[#DCE2E7] pb-9 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-civic-700">
              Panel administrator
            </p>
            <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
              Dashboard Admin
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              Kelola laporan yang masuk, perbarui status, dan tambahkan
              catatan penanganan.
            </p>
          </div>

          <button
            type="button"
            onClick={refreshReports}
            className="inline-flex w-fit items-center gap-3 border border-civic-900 px-5 py-3 text-sm font-bold text-civic-900 transition-colors hover:bg-civic-100"
          >
            <span aria-hidden="true">↻</span>
            Muat ulang data
          </button>
        </section>

        {!loading && !error && (
          <section className="grid grid-cols-2 border-b border-[#DCE2E7] py-7 sm:grid-cols-3 lg:grid-cols-5">
            {summary.map((item, index) => (
              <div
                key={item.label}
                className={`py-3 ${
                  index > 0
                    ? 'border-l border-[#DCE2E7] pl-5 sm:pl-7'
                    : ''
                }`}
              >
                <p className={`font-display text-3xl sm:text-4xl ${item.color}`}>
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
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              Data laporan
            </p>
            <h2 className="mt-1 font-display text-3xl text-ink">
              Seluruh laporan
            </h2>
            {!loading && !error && (
              <p className="mt-2 text-sm text-muted">
                {reports.length} laporan diterima
              </p>
            )}
          </div>

          {loading && (
            <div className="border-y border-[#DCE2E7] py-16 text-center">
              <p className="text-sm text-muted">Memuat seluruh laporan...</p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
            >
              <p className="font-bold">Data laporan tidak dapat dimuat</p>
              <p className="mt-1">{error}</p>
            </div>
          )}

          {!loading && !error && reports.length === 0 && (
            <div className="border-y border-[#DCE2E7] py-16 text-center">
              <h3 className="font-display text-2xl text-ink">
                Belum ada laporan
              </h3>
              <p className="mt-2 text-sm text-muted">
                Belum ada laporan yang masuk ke sistem.
              </p>
            </div>
          )}

          {!loading && !error && reports.length > 0 && (
            <div className="space-y-6">
              {reports.map((report) => (
                <ReportAdminCard
                  key={report.id}
                  report={report}
                  onUpdated={refreshReports}
                />
              ))}
            </div>
          )}
        </section>

        <footer className="mt-14 flex flex-col justify-between gap-2 border-t border-[#DCE2E7] pt-5 text-xs text-muted sm:flex-row">
          <p>Lapor! Pontianak — Simulasi platform pelaporan warga.</p>
          <p>Bukan layanan resmi pemerintah.</p>
        </footer>
      </div>
    </main>
  )
}

export default AdminDashboardPage

