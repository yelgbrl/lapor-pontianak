
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

const categories = [
  {
    number: '01',
    icon: '↗',
    name: 'Jalan Rusak',
    description: 'Jalan berlubang, permukaan retak, dan kerusakan badan jalan.',
  },
  {
    number: '02',
    icon: '✳',
    name: 'Lampu Jalan',
    description: 'Lampu penerangan yang mati atau tidak berfungsi.',
  },
  {
    number: '03',
    icon: '≈',
    name: 'Drainase',
    description: 'Saluran air tersumbat dan kondisi drainase yang rusak.',
  },
  {
    number: '04',
    icon: '▤',
    name: 'Sampah',
    description: 'Penumpukan sampah dan kondisi lingkungan yang kotor.',
  },
  {
    number: '05',
    icon: '⌂',
    name: 'Fasilitas Umum',
    description: 'Kerusakan fasilitas publik yang digunakan bersama.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Temukan masalah',
    description:
      'Amati kondisi fasilitas publik di sekitarmu. Catat lokasi dan jenis kerusakannya.',
  },
  {
    number: '02',
    title: 'Kirim laporan',
    description:
      'Isi formulir, pilih kategori, tuliskan keterangan, dan sertakan foto sebagai dokumentasi.',
  },
  {
    number: '03',
    title: 'Pantau perkembangannya',
    description:
      'Admin memeriksa laporan dan memperbarui statusnya. Kamu bisa melihat perkembangannya melalui akunmu.',
  },
]

const heroImageUrl =
  'https://img.cnt.traveloka.com/tvlk/blog/2024/02/Wisata-Pontianak-Traveloka-Xperience.webp'

function HomePage() {
  const { user, logout } = useAuth()
  const isAdmin = user?.role === 'ADMIN'

  const primaryLink = isAdmin
    ? '/admin'
    : user
      ? '/reports/create'
      : '/login'

  const primaryLabel = isAdmin
    ? 'Buka dashboard'
    : user
      ? 'Buat laporan'
      : 'Mulai melapor'

  return (
    <div className="min-h-screen overflow-hidden bg-paper text-ink">
      <header className="sticky top-0 z-50 border-b border-[#DCE2E7] bg-paper/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link to="/" className="shrink-0 leading-none">
            <span className="font-display text-2xl text-civic-900">
              Lapor<span className="text-civic-700">!</span>
            </span>
            <span className="ml-2 text-sm font-semibold tracking-wide text-ink">
              PONTIANAK
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted lg:flex">
            <Link to="/" className="text-civic-900">
              Beranda
            </Link>
            <Link to="/track" className="transition hover:text-civic-900">
              Lacak laporan
            </Link>
            <a href="#kategori" className="transition hover:text-civic-900">
              Kategori
            </a>
            <a href="#cara-kerja" className="transition hover:text-civic-900">
              Cara kerja
            </a>
            <a href="#tentang" className="transition hover:text-civic-900">
              Tentang
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            {user ? (
              <>
                <span className="hidden text-sm text-muted xl:block">
                  Halo, <strong className="text-ink">{user.name}</strong>
                </span>

                {!isAdmin && (
                  <Link
                    to="/reports"
                    className="hidden text-sm font-semibold text-civic-900 transition hover:text-civic-700 sm:block"
                  >
                    Riwayat
                  </Link>
                )}

                <Link
                  to={isAdmin ? '/admin' : '/reports/create'}
                  className="bg-civic-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-civic-700"
                >
                  {isAdmin ? 'Dashboard' : 'Buat laporan'}
                </Link>

                <button
                  onClick={logout}
                  className="hidden text-sm font-semibold text-muted transition hover:text-danger sm:block"
                >
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-civic-900 transition hover:text-civic-700"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="bg-civic-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-civic-700"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>

        <nav className="flex gap-6 overflow-x-auto border-t border-[#DCE2E7] px-5 py-3 text-xs font-semibold text-muted lg:hidden sm:px-8">
          <Link to="/track" className="shrink-0 text-civic-900">
            Lacak laporan
          </Link>
          <a href="#kategori" className="shrink-0">
            Kategori
          </a>
          <a href="#cara-kerja" className="shrink-0">
            Cara kerja
          </a>
          <a href="#tentang" className="shrink-0">
            Tentang
          </a>
          {user && (
            <button onClick={logout} className="shrink-0 text-danger">
              Keluar
            </button>
          )}
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-28">
          <div className="relative z-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-civic-700" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-civic-900">
                Ruang Peduli Kota
              </p>
            </div>

            <h1 className="max-w-3xl font-display text-5xl leading-[1.08] tracking-tight text-civic-950 sm:text-6xl lg:text-7xl">
              Kenali masalahnya.
              <span className="mt-2 block text-civic-700">
                Laporkan kerusakannya.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Jalan berlubang, lampu mati, atau saluran air tersumbat?
              Dokumentasikan kondisi fasilitas publik di sekitar kita
              melalui Lapor! Pontianak.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                to={primaryLink}
                className="inline-flex items-center gap-5 bg-civic-900 px-6 py-4 text-sm font-bold text-white transition hover:bg-civic-700"
              >
                {primaryLabel}
                <span aria-hidden="true" className="text-lg">
                  ↗
                </span>
              </Link>

              <a
                href="#cara-kerja"
                className="border-b border-civic-900 pb-1 text-sm font-bold text-civic-900 transition hover:border-civic-700 hover:text-civic-700"
              >
                Pelajari alurnya
              </a>
            </div>

            <div className="mt-14 border-l-2 border-civic-700 pl-5">
              <p className="max-w-md text-sm leading-6 text-muted">
                Sebuah ruang belajar untuk membangun kepedulian terhadap
                lingkungan dan fasilitas publik Kota Pontianak.
              </p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div
              className="relative min-h-[420px] overflow-hidden bg-cover bg-center sm:min-h-[520px]"
              style={{
                backgroundImage: `url("${heroImageUrl}")`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-civic-950/90 via-civic-950/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 text-white sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                  Kota Pontianak
                </p>
                <h2 className="mt-3 max-w-sm font-display text-3xl leading-tight text-white sm:text-4xl">
                  Satu sungai, banyak cerita, satu kota yang kita jaga bersama.
                </h2>
              </div>
            </div>

            <p className="mt-3 text-right text-xs text-muted">
              Foto:{' '}
              <a
                href="https://www.traveloka.com/"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Traveloka
              </a>
            </p>
          </div>
        </section>

        {/* Platform Information */}
        <section className="border-y border-[#DCE2E7] bg-white">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 py-7 sm:px-8 md:grid-cols-[1fr_2fr] md:items-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-civic-900">
              Tentang platform ini
            </p>
            <p className="max-w-3xl text-sm leading-7 text-muted">
              Lapor! Pontianak merupakan proyek simulasi pengaduan
              infrastruktur publik untuk pembelajaran pemrograman web.
              Platform ini bukan layanan pengaduan resmi Pemerintah Kota
              Pontianak.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section
          id="kategori"
          className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-civic-700">
                01 / Kenali persoalannya
              </p>
              <h2 className="mt-5 max-w-md font-display text-4xl leading-tight text-civic-950 sm:text-5xl">
                Hal kecil yang berdampak pada banyak orang.
              </h2>
              <p className="mt-6 max-w-sm text-base leading-7 text-muted">
                Pilih jenis kerusakan yang paling sesuai dengan kondisi
                yang kamu temukan di lingkungan sekitar.
              </p>
            </div>

            <div className="border-t border-[#DCE2E7]">
              {categories.map((category) => (
                <div
                  key={category.number}
                  className="group grid grid-cols-[42px_36px_1fr] items-start gap-3 border-b border-[#DCE2E7] py-6 transition sm:grid-cols-[54px_48px_1fr] sm:gap-4 sm:py-7"
                >
                  <span className="pt-1 text-xs font-semibold tabular-nums text-muted">
                    {category.number}
                  </span>

                  <span className="font-display text-2xl text-civic-700 transition group-hover:translate-x-1">
                    {category.icon}
                  </span>

                  <div>
                    <h3 className="font-display text-2xl text-civic-950">
                      {category.name}
                    </h3>
                    <p className="mt-1 max-w-lg text-sm leading-6 text-muted">
                      {category.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="cara-kerja"
          className="scroll-mt-28 bg-civic-950 text-white"
        >
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                  02 / Dari temuan menjadi laporan
                </p>
                <h2 className="mt-5 max-w-md font-display text-4xl leading-tight sm:text-5xl">
                  Tiga langkah untuk mulai peduli.
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100/75">
                  Proses pelaporan dirancang sederhana agar dokumentasi
                  masalah fasilitas publik bisa dilakukan dengan mudah.
                </p>
              </div>

              <div className="border-t border-white/20">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="grid grid-cols-[55px_1fr] gap-4 border-b border-white/20 py-7 sm:grid-cols-[75px_1fr] sm:py-9"
                  >
                    <span className="font-display text-3xl text-blue-300">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100/75">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-8 border-y border-[#DCE2E7] py-10 md:grid-cols-[1fr_auto] md:items-center md:py-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-civic-700">
                Mulai dari sekitarmu
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-civic-950 sm:text-5xl">
                Melihat masalah adalah awal dari kepedulian.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
                Dokumentasikan kondisi fasilitas publik dan pantau
                perkembangan laporan melalui platform ini.
              </p>
            </div>

            <Link
              to={primaryLink}
              className="inline-flex w-fit items-center gap-6 bg-civic-900 px-7 py-4 text-sm font-bold text-white transition hover:bg-civic-700"
            >
              {primaryLabel}
              <span aria-hidden="true" className="text-lg">
                ↗
              </span>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="tentang" className="scroll-mt-28 bg-[#102F4B] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <Link to="/" className="font-display text-3xl">
              Lapor<span className="text-blue-300">!</span> Pontianak
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-blue-100/70">
              Ruang simulasi pelaporan kerusakan infrastruktur publik
              sebagai bagian dari proyek pembelajaran pemrograman web.
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
              Informasi proyek
            </p>
            <p className="mt-3 text-sm text-blue-100/70">
              Bukan layanan pengaduan resmi pemerintah.
            </p>
            <p className="mt-6 text-xs text-blue-100/50">
              © 2026 Lapor! Pontianak · Proyek Pembelajaran Pemrograman Web
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage

