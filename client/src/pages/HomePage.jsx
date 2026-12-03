
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

const categories = [
  { icon: '🛣️', name: 'Jalan Rusak', description: 'Jalan berlubang dan rusak' },
  { icon: '💡', name: 'Lampu Jalan', description: 'Lampu penerangan mati' },
  { icon: '🌊', name: 'Drainase', description: 'Saluran air tersumbat' },
  { icon: '🗑️', name: 'Sampah', description: 'Penumpukan sampah liar' },
  { icon: '🏢', name: 'Fasilitas Umum', description: 'Kerusakan fasilitas publik' },
]

const steps = [
  {
    number: '01',
    title: 'Buat Laporan',
    description: 'Isi formulir laporan dengan lokasi, deskripsi, dan foto kerusakan.',
  },
  {
    number: '02',
    title: 'Laporan Diproses',
    description: 'Petugas akan menerima dan menindaklanjuti laporan masyarakat.',
  },
  {
    number: '03',
    title: 'Pantau Perkembangan',
    description: 'Pantau status laporan hingga masalah selesai ditangani.',
  },
]

function HomePage() {
  const { user, logout } = useAuth()
  const isAdmin = user?.role === 'ADMIN'

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-2xl font-extrabold tracking-tight text-blue-700">
            Lapor<span className="text-orange-500">!</span>
            <span className="ml-1 text-slate-800">Pontianak</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link to="/" className="font-medium text-blue-700">
              Beranda
            </Link>
            <a href="#kategori" className="text-slate-600 hover:text-blue-700">
              Kategori
            </a>
            <a href="#cara-kerja" className="text-slate-600 hover:text-blue-700">
              Cara Kerja
            </a>
            <a href="#kontak" className="text-slate-600 hover:text-blue-700">
              Tentang
            </a>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="hidden font-medium text-slate-700 sm:block">
                  Halo, {user.name}
                </span>

                {isAdmin ? (
                  <Link
                    to="/admin"
                    className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                  >
                    Dashboard Admin
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/reports"
                      className="font-semibold text-blue-700 hover:text-blue-800"
                    >
                      Riwayat Laporan
                    </Link>

                    <Link
                      to="/reports/create"
                      className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                    >
                      Buat Laporan
                    </Link>
                  </>
                )}

                <button
                  onClick={logout}
                  className="font-semibold text-red-600 hover:text-red-700"
                >
                  Keluar
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
              >
                Masuk
              </Link>
            )}
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-blue-950">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
            <div>
              <span className="inline-block rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
                Platform Pengaduan Masyarakat
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-6xl">
                Bersama Wujudkan
                <span className="block text-orange-400">Pontianak Lebih Baik.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">
                Temukan masalah infrastruktur di sekitarmu? Laporkan dengan
                mudah dan bantu menciptakan lingkungan kota yang lebih aman,
                nyaman, dan tertata.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#lapor"
                  className="rounded-xl bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600"
                >
                  Laporkan Sekarang →
                </a>
                <a
                  href="#cara-kerja"
                  className="rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Pelajari Caranya
                </a>
              </div>

              <p className="mt-8 text-sm text-blue-200">
                Satu laporan kecil, perubahan besar untuk kota kita.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">
                <div className="text-6xl">🏙️</div>
                <h2 className="mt-6 text-2xl font-bold text-white">
                  Suara Warga, Perubahan Nyata
                </h2>
                <p className="mt-3 leading-relaxed text-blue-100">
                  Jadilah bagian dari masyarakat yang peduli terhadap kondisi
                  fasilitas dan infrastruktur publik di Kota Pontianak.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-2xl font-bold text-orange-400">Mudah</p>
                    <p className="mt-1 text-sm text-blue-100">Pelaporan online</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-2xl font-bold text-orange-400">Terpantau</p>
                    <p className="mt-1 text-sm text-blue-100">Status laporan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="kategori" className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Kategori Pengaduan
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Apa yang Ingin Kamu Laporkan?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Pilih kategori kerusakan infrastruktur yang kamu temukan di
              lingkungan sekitar.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <div
                key={category.name}
                className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <div className="text-4xl">{category.icon}</div>
                <h3 className="mt-5 font-bold">{category.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="cara-kerja" className="bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="font-bold uppercase tracking-widest text-blue-700">
                Proses Pelaporan
              </p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Melapor Jadi Lebih Mudah
              </h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {steps.map((step) => (
                <div key={step.number} className="rounded-2xl bg-white p-8 shadow-sm">
                  <span className="text-4xl font-extrabold text-blue-200">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-500">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section id="lapor" className="bg-blue-700 px-6 py-20 text-center">
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            Mari Bangun Pontianak Bersama!
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Jangan biarkan kerusakan infrastruktur terabaikan.
            Suarakan kepedulianmu melalui laporan masyarakat.
          </p>

          {isAdmin ? (
            <Link
              to="/admin"
              className="mt-8 inline-block rounded-xl bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Buka Dashboard Admin →
            </Link>
          ) : (
            <Link
              to={user ? '/reports/create' : '/login'}
              className="mt-8 inline-block rounded-xl bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Mulai Buat Laporan →
            </Link>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer id="kontak" className="bg-blue-950 px-6 py-10 text-center text-blue-200">
        <p className="text-xl font-extrabold text-white">
          Lapor<span className="text-orange-400">!</span> Pontianak
        </p>
        <p className="mt-3 text-sm">
          Platform simulasi pengaduan infrastruktur publik Kota Pontianak.
        </p>
        <p className="mt-6 text-xs text-blue-300">
          © 2026 Lapor! Pontianak. Proyek Pembelajaran Pemrograman Web.
        </p>
      </footer>
    </div>
  )
}

export default HomePage

