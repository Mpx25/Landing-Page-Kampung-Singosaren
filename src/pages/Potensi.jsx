const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const kategoriPotensi = [
  {
    nomor: "01",
    ikon: "🤝",
    judul: "Sosial dan Kemasyarakatan",
    gambar: "/potensi-sosial.jpg",
    deskripsi:
      "Kehidupan sosial masyarakat Kampung Singosaren tumbuh melalui kebersamaan, partisipasi, dan berbagai kegiatan warga yang mempererat hubungan antaranggota masyarakat.",
    contoh: "PKK RW 12 · AMUSI · PAUD SPS Gembira",
  },
  {
    nomor: "02",
    ikon: "🌱",
    judul: "Lingkungan",
    gambar: "/potensi-lingkungan.jpg",
    deskripsi:
      "Kepedulian terhadap lingkungan diwujudkan melalui kegiatan pengelolaan sampah, kebersihan, serta upaya menjaga lingkungan kampung agar tetap bersih dan nyaman.",
    contoh: "Bank Sampah Mugi Resik",
  },
  {
    nomor: "03",
    ikon: "🩺",
    judul: "Kesehatan Masyarakat",
    gambar: "/potensi-kesehatan.png",
    deskripsi:
      "Pelayanan kesehatan masyarakat menjadi salah satu bagian penting dalam mendukung kesejahteraan warga, khususnya melalui kegiatan pemantauan kesehatan ibu dan anak.",
    contoh: "Posyandu Lada 12",
  },
  {
    nomor: "04",
    ikon: "🏪",
    judul: "Ekonomi dan UMKM",
    gambar: "/potensi-ekonomi.jpeg",
    deskripsi:
      "Potensi ekonomi masyarakat berkembang melalui kegiatan usaha, koperasi, serta sektor pertanian yang menjadi bagian dari aktivitas ekonomi lokal.",
    contoh:
      "Koperasi Singosaren Maju Bersama · Gapoktan Ngudi Mulyo",
  },
];

const kegiatanSosial = [
  {
    nomor: "01",
    judul: "PKK",
    gambar: "/sosial-pkk.jpg",
    deskripsi:
      "PKK menjadi wadah partisipasi perempuan dalam berbagai kegiatan kemasyarakatan, pemberdayaan keluarga, serta upaya meningkatkan kesejahteraan masyarakat.",
  },
  {
    nomor: "02",
    judul: "Arisan Warga",
    gambar: "/sosial-arisan.jpg",
    deskripsi:
      "Arisan warga menjadi kegiatan berkala yang mempererat silaturahmi, membangun komunikasi, serta menjaga hubungan kekeluargaan antarwarga.",
  },
  {
    nomor: "03",
    judul: "Pertemuan Bapak-Bapak",
    gambar: "/sosial-pertemuan-bapak.jpg",
    deskripsi:
      "Pertemuan bapak-bapak menjadi ruang komunikasi dan musyawarah untuk bertukar informasi, membahas kebutuhan, serta perkembangan lingkungan kampung.",
  },
  {
    nomor: "04",
    judul: "Kegiatan Sosial",
    gambar: "/sosial-kegiatan.jpg",
    deskripsi:
      "Berbagai kegiatan seperti gotong royong, kerja bakti, dan kepedulian terhadap sesama mencerminkan semangat kebersamaan masyarakat Kampung Singosaren.",
  },
];

const kegiatanLingkungan = [
  {
    nomor: "01",
    judul: "Bank Sampah Mugi Resik",
    gambar: "/lingkungan-bank-sampah.jpg",
    deskripsi:
      "Bank Sampah Mugi Resik menjadi salah satu upaya masyarakat dalam mengelola sampah melalui kegiatan pengumpulan dan pemilahan sampah yang masih memiliki nilai guna.",
  },
  {
    nomor: "02",
    judul: "Kerja Bakti Lingkungan",
    gambar: "/lingkungan-kerja-bakti.jpg",
    deskripsi:
      "Kerja bakti merupakan kegiatan gotong royong warga untuk membersihkan lingkungan, merawat fasilitas bersama, serta menciptakan suasana kampung yang bersih dan nyaman.",
  },
  {
    nomor: "03",
    judul: "Pengelolaan Sampah",
    gambar: "/lingkungan-pengelolaan-sampah.jpg",
    deskripsi:
      "Pengelolaan sampah dilakukan melalui pembiasaan memilah dan memanfaatkan sampah rumah tangga agar dapat mengurangi sampah yang dibuang ke lingkungan.",
  },
  {
    nomor: "04",
    judul: "Penghijauan dan Biopori",
    gambar: "/lingkungan-biopori.jpg",
    deskripsi:
      "Upaya menjaga lingkungan juga dilakukan melalui penghijauan dan penerapan lubang biopori untuk membantu meningkatkan penyerapan air ke dalam tanah.",
  },
];

const kegiatanKesehatan = [
  {
    nomor: "01",
    judul: "Posyandu Lada 12",
    gambar: "/kesehatan-posyandu.jpg",
    deskripsi:
      "Posyandu Lada 12 menjadi salah satu wadah pelayanan kesehatan masyarakat yang mendukung pemantauan kondisi kesehatan warga, khususnya ibu dan anak.",
  },
  {
    nomor: "02",
    judul: "Pemantauan Kesehatan Ibu dan Anak",
    gambar: "/kesehatan-ibu-anak.jpg",
    deskripsi:
      "Pemantauan kesehatan ibu dan anak merupakan bagian dari upaya menjaga kesehatan keluarga melalui pemeriksaan dan pemantauan kondisi kesehatan secara berkala.",
  },
  {
    nomor: "03",
    judul: "Pelayanan Kesehatan Masyarakat",
    gambar: "/kesehatan-masyarakat.jpg",
    deskripsi:
      "Pelayanan kesehatan masyarakat menjadi bentuk kepedulian terhadap kesejahteraan warga serta mendukung peningkatan kesadaran akan pentingnya menjaga kesehatan.",
  },
];

const kegiatanEkonomi = [
  {
    nomor: "01",
    judul: "Koperasi Singosaren Maju Bersama",
    gambar: "/ekonomi-koperasi.jpg",
    deskripsi:
      "Koperasi Singosaren Maju Bersama menjadi salah satu potensi ekonomi lokal yang mendukung kegiatan perekonomian serta semangat kerja sama antaranggota masyarakat.",
  },
  {
    nomor: "02",
    judul: "Gapoktan Ngudi Mulyo",
    gambar: "/ekonomi-gapoktan.jpg",
    deskripsi:
      "Gapoktan Ngudi Mulyo menjadi wadah bagi masyarakat yang bergerak di bidang pertanian untuk memperkuat kerja sama dan mendukung pengembangan sektor pertanian lokal.",
  },
  {
    nomor: "03",
    judul: "Usaha Mikro dan UMKM",
    gambar: "/ekonomi-umkm.jpg",
    deskripsi:
      "Usaha mikro dan UMKM menjadi bagian dari potensi ekonomi masyarakat melalui berbagai kegiatan usaha yang dapat mendukung pendapatan dan perekonomian keluarga.",
  },
];

// ================= KARTU KATEGORI =================

function KartuKategori({ item }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5D8C5] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden bg-[#E5D8C5]">
        <img
          src={asset(item.gambar)}
          alt={`Dokumentasi ${item.judul} Kampung Singosaren`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#30271F]/70 via-transparent to-transparent" />

        <span className="absolute bottom-5 left-7 text-xs font-bold tracking-[0.2em] text-white">
          {item.nomor} — POTENSI KAMPUNG
        </span>

        <div className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 text-2xl shadow-md backdrop-blur-sm">
          {item.ikon}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <h3 className="text-2xl font-bold leading-snug text-[#30271F]">
          {item.judul}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-8 text-[#6F6255]">
          {item.deskripsi}
        </p>

        <div className="mt-7 border-t border-[#E5D8C5] pt-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#94663D]">
            Bagian dari Potensi
          </p>

          <p className="mt-3 text-sm font-medium leading-7 text-[#81512F]">
            {item.contoh}
          </p>
        </div>

        <div className="mt-6 h-1 w-12 rounded-full bg-[#C9A36A] transition-all duration-300 group-hover:w-20" />
      </div>
    </article>
  );
}

// ================= KARTU KEGIATAN =================

function KartuKegiatan({ item, warnaKartu = "bg-[#F7F1E5]" }) {
  return (
    <article
      className={`group overflow-hidden rounded-3xl border border-[#E5D8C5] ${warnaKartu} transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
    >
      <div className="relative h-56 overflow-hidden bg-[#E5D8C5]">
        <img
          src={asset(item.gambar)}
          alt={`Dokumentasi ${item.judul} Kampung Singosaren`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#30271F]/50 via-transparent to-transparent" />

        <span className="absolute bottom-4 left-6 text-xs font-bold tracking-[0.2em] text-white">
          KEGIATAN {item.nomor}
        </span>
      </div>

      <div className="p-6 sm:p-7">
        <h3 className="text-xl font-bold leading-snug text-[#30271F]">
          {item.judul}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#6F6255]">
          {item.deskripsi}
        </p>

        <div className="mt-5 h-1 w-10 rounded-full bg-[#C9A36A] transition-all duration-300 group-hover:w-16" />
      </div>
    </article>
  );
}

// ================= HALAMAN POTENSI =================

export default function Potensi() {
  return (
    <main className="overflow-hidden bg-[#F7F1E5]">

      {/* ================= HERO ================= */}
      <section className="relative px-6 pb-20 pt-24 sm:px-10 lg:px-20 lg:pb-28 lg:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#94663D]">
              <span className="h-px w-10 bg-[#C9A36A]" />
              Potensi Kampung
            </span>

            <h1 className="mt-7 max-w-xl text-4xl font-bold leading-tight text-[#30271F] sm:text-5xl lg:text-6xl">
              Potensi yang Tumbuh dari Kebersamaan.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#6F6255]">
              Mengenal berbagai potensi masyarakat Kampung Singosaren yang
              berkembang melalui kebersamaan, kepedulian, dan partisipasi
              warga.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <span className="h-1 w-16 rounded-full bg-[#C9A36A]" />
              <span className="text-sm font-semibold tracking-wide text-[#81512F]">
                RW 12 Kampung Singosaren
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[#C9A36A]/50" />

            <div className="relative h-[350px] overflow-hidden rounded-t-[180px] rounded-b-3xl shadow-xl sm:h-[460px]">
              <img
                src={asset("desa-singosaren.jpeg")}
                alt="Suasana Kampung Singosaren"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-7 -left-5 rounded-2xl bg-white px-6 py-5 shadow-lg sm:-left-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#94663D]">
                Semangat Warga
              </p>

              <p className="mt-2 text-lg font-bold text-[#30271F]">
                Rukun, Guyub, Maju
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PEMBUKAAN ================= */}
      <section className="bg-[#30271F] px-6 py-20 text-[#F7F1E5] sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#C9A36A]">
              Mengenal Singosaren
            </span>

            <h2 className="mt-6 max-w-xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Mengenal Kekayaan Potensi Masyarakat
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-[#E5D8C5] sm:text-base">
              Kampung Singosaren memiliki berbagai potensi yang tumbuh dari
              kehidupan dan partisipasi masyarakatnya. Mulai dari kegiatan
              sosial kemasyarakatan, kepedulian terhadap lingkungan,
              pelayanan kesehatan, hingga usaha ekonomi lokal.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#E5D8C5] sm:text-base">
              Berbagai potensi tersebut menjadi bagian penting dalam
              mendukung kehidupan masyarakat serta mendorong perkembangan
              kampung. Mari mengenal lebih dekat potensi yang dimiliki
              Kampung Singosaren.
            </p>

            <div className="mt-9 border-l-2 border-[#C9A36A] pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A36A]">
                Semboyan Kampung
              </p>

              <p className="mt-2 text-2xl font-bold tracking-wide text-white">
                Rukun Warga, Guyub, Maju
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RAGAM POTENSI ================= */}
      <section className="px-6 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#94663D]">
              Ragam Potensi
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl">
              Empat Bidang Potensi Kampung Singosaren
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#6F6255]">
              Berbagai potensi yang dimiliki Kampung Singosaren tumbuh
              melalui kegiatan dan peran aktif masyarakat dalam kehidupan
              sehari-hari.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {kategoriPotensi.map((item) => (
              <KartuKategori key={item.nomor} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOSIAL DAN KEMASYARAKATAN ================= */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#94663D]">
                01 — Sosial dan Kemasyarakatan
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl">
                Tumbuh dalam Kebersamaan
              </h2>
            </div>

            <p className="text-sm leading-8 text-[#6F6255]">
              Kehidupan sosial masyarakat Kampung Singosaren terjalin melalui
              berbagai kegiatan yang menjadi wadah interaksi, komunikasi,
              dan kebersamaan antarwarga. Kegiatan tersebut tidak hanya
              mempererat hubungan kekeluargaan, tetapi juga mendorong
              partisipasi masyarakat dalam menjaga kerukunan dan
              keharmonisan lingkungan.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {kegiatanSosial.map((item) => (
              <KartuKegiatan
                key={item.nomor}
                item={item}
                warnaKartu="bg-[#F7F1E5]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= LINGKUNGAN ================= */}
      <section className="bg-[#F7F1E5] px-6 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#94663D]">
                02 — Lingkungan
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl">
                Menjaga Lingkungan, Membangun Kepedulian
              </h2>
            </div>

            <p className="text-sm leading-8 text-[#6F6255]">
              Kepedulian masyarakat Kampung Singosaren terhadap lingkungan
              diwujudkan melalui berbagai kegiatan yang berorientasi pada
              kebersihan, pengelolaan sampah, dan pelestarian lingkungan.
              Partisipasi warga menjadi bagian penting dalam menciptakan
              lingkungan kampung yang bersih, sehat, dan nyaman untuk
              ditinggali.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {kegiatanLingkungan.map((item) => (
              <KartuKegiatan
                key={item.nomor}
                item={item}
                warnaKartu="bg-white"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= KESEHATAN MASYARAKAT ================= */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#94663D]">
                03 — Kesehatan Masyarakat
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl">
                Membangun Masyarakat yang Sehat dan Sejahtera
              </h2>
            </div>

            <p className="text-sm leading-8 text-[#6F6255]">
              Kesehatan masyarakat menjadi salah satu aspek penting dalam
              mendukung kualitas hidup warga Kampung Singosaren. Melalui
              keberadaan Posyandu Lada 12 dan berbagai bentuk pelayanan
              kesehatan, masyarakat memiliki wadah untuk memperoleh
              pemantauan kesehatan serta meningkatkan kesadaran akan
              pentingnya menjaga kesehatan keluarga.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {kegiatanKesehatan.map((item) => (
              <KartuKegiatan
                key={item.nomor}
                item={item}
                warnaKartu="bg-[#F7F1E5]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= EKONOMI DAN UMKM ================= */}
      <section className="bg-[#F7F1E5] px-6 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#94663D]">
                04 — Ekonomi dan UMKM
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl">
                Mengembangkan Potensi Ekonomi Lokal
              </h2>
            </div>

            <p className="text-sm leading-8 text-[#6F6255]">
              Potensi ekonomi Kampung Singosaren berkembang melalui
              keberadaan koperasi, kelompok tani, serta berbagai kegiatan
              usaha masyarakat. Berbagai potensi tersebut menjadi bagian
              dari aktivitas ekonomi lokal yang mendukung kemandirian
              masyarakat dan membuka peluang pengembangan usaha.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {kegiatanEkonomi.map((item) => (
              <KartuKegiatan
                key={item.nomor}
                item={item}
                warnaKartu="bg-white"
              />
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
