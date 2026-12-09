export default function Kontak() {
  return (
    <main className="bg-[#F7F1E5] text-[#30271F]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#30271F] px-6 py-24 text-center text-white sm:py-32">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#94663D]/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#C9A36A]/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#F2CD91]">
            Kampung Singosaren
          </p>

          <h1 className="text-4xl font-bold sm:text-6xl">
            Hubungi Kami
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
            Selamat datang di Kampung Singosaren.
            Kami terbuka untuk menerima kunjungan dan
            berbagai informasi terkait kehidupan masyarakat kampung.
          </p>
        </div>
      </section>

      {/* INFORMASI */}
      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#94663D]">
              Informasi Kontak
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Temukan Informasi Kami
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#6F6255]">
              Kenali lokasi dan lingkungan Kampung Singosaren
              melalui informasi berikut.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* ALAMAT */}
            <div className="rounded-3xl border border-[#E5D8C5] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2E5D3] text-3xl">
                📍
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Alamat Kampung
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#6F6255]">
                Kampung Singosaren, Pakuncen, Yogyakarta.
              </p>

              <p className="mt-5 text-sm font-semibold text-[#94663D]">
                Daerah Istimewa Yogyakarta
              </p>
            </div>

            {/* LINGKUNGAN */}
            <div className="rounded-3xl border border-[#E5D8C5] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2E5D3] text-3xl">
                🏡
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Lingkungan Kampung
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#6F6255]">
                Kampung Singosaren merupakan lingkungan
                masyarakat dengan berbagai kegiatan sosial,
                pendidikan, ekonomi, dan pemberdayaan warga.
              </p>

              <p className="mt-5 text-sm font-semibold text-[#94663D]">
                Kampung yang aktif dan berkembang
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* MAPS */}
      <section className="px-6 pb-20 sm:px-10">
        <div className="mx-auto max-w-6xl">

          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#94663D]">
              Lokasi Kami
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Temukan Kampung Singosaren
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#6F6255]">
              Berikut peta untuk membantu menemukan lokasi Kampung Singosaren.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E5D8C5] bg-white p-2 shadow-sm">
            <iframe
              title="Peta Kampung Singosaren"
              src="https://www.google.com/maps?q=Kampung%20Singosaren%20Pakuncen%20Yogyakarta&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      {/* PENUTUP */}
      <section className="bg-[#81512F] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#F2CD91]">
            Kampung Singosaren
          </p>

          <h2 className="text-2xl font-bold sm:text-4xl">
            Mengenal Kampung, Membangun Kebersamaan
          </h2>

          <p className="mt-5 text-sm leading-8 text-white/80">
            Mari mengenal lebih dekat Kampung Singosaren,
            lingkungan yang tumbuh melalui kebersamaan,
            partisipasi, dan semangat masyarakatnya.
          </p>

        </div>
      </section>

    </main>
  );
}
