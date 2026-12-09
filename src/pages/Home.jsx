import { Link } from "react-router-dom";

// BASE URL UNTUK LOCALHOST DAN GITHUB PAGES
const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const wilayah = [
  {
    label: "RW 12",
    title: "Rukun Warga 12",
    description: "Mengenal wilayah RW 12 Kampung Singosaren.",
    foto: "/rw-12.jpg",
  },
  {
    label: "Kepala Kampung",
    title: "Kepala Kampung",
    description: "Informasi kepemimpinan Kampung Singosaren.",
    foto: "/kepala-kampung.jpg",
  },
  {
    label: "RT 52",
    title: "Rukun Tetangga 52",
    description: "Informasi wilayah dan lingkungan RT 52.",
    foto: "/rt-52.jpg",
  },
  {
    label: "RT 53",
    title: "Rukun Tetangga 53",
    description: "Informasi wilayah dan lingkungan RT 53.",
    foto: "/rt-53.jpg",
  },
  {
    label: "RT 54",
    title: "Rukun Tetangga 54",
    description: "Informasi wilayah dan lingkungan RT 54.",
    foto: "/rt-54.jpg",
  },
  {
    label: "RT 55",
    title: "Rukun Tetangga 55",
    description: "Informasi wilayah dan lingkungan RT 55.",
    foto: "/rt-55.jpg",
  },
  {
    label: "RT 56",
    title: "Rukun Tetangga 56",
    description: "Informasi wilayah dan lingkungan RT 56.",
    foto: "/rt-56.jpg",
  },
];

const kegiatanWarga = [
  {
    nomor: "01",
    nama: "PKK RW 12",
    inisial: "PKK",
    logo: "/logo-pkk-rw12.png",
    deskripsi:
      "Wadah pemberdayaan keluarga dan masyarakat dalam mendukung kesejahteraan serta kehidupan sosial warga RW 12.",
  },
  {
    nomor: "02",
    nama: "Posyandu Lada 12",
    inisial: "PL",
    logo: "/logo-posyandu-lada12.png",
    deskripsi:
      "Kegiatan pelayanan kesehatan masyarakat yang mendukung pemantauan kesehatan ibu, anak, dan keluarga.",
  },
  {
    nomor: "03",
    nama: "Bank Sampah Mugi Resik",
    inisial: "BS",
    logo: "/logo-bank-sampah.png",
    deskripsi:
      "Kegiatan pengelolaan sampah yang mendorong kepedulian warga terhadap kebersihan dan kelestarian lingkungan.",
  },
  {
    nomor: "04",
    nama: "Gapoktani Ngudi Mulyo",
    inisial: "GN",
    logo: "/logo-gapoktani.png",
    deskripsi:
      "Kelompok gabungan petani yang menjadi bagian dari kegiatan dan pengembangan sektor pertanian masyarakat.",
  },
  {
    nomor: "05",
    nama: "AMUSI",
    inisial: "AM",
    logo: "/logo-amusi.png",
    deskripsi:
      "Angkatan Muda Singosaren sebagai wadah generasi muda dalam berpartisipasi pada kegiatan dan kehidupan masyarakat.",
  },
  {
    nomor: "06",
    nama: "PAUD SPS Gembira",
    inisial: "PG",
    logo: "/logo-paud-gembira.png",
    deskripsi:
      "Layanan pendidikan anak usia dini sebagai bagian dari dukungan terhadap tumbuh kembang dan pembelajaran anak.",
  },
  {
    nomor: "07",
    nama: "Koperasi Singosaren Maju Bersama",
    inisial: "KSMB",
    logo: "/logo-koperasi.png",
    deskripsi:
      "Wadah kegiatan ekonomi bersama yang mendukung pengembangan usaha dan kesejahteraan masyarakat.",
  },
  {
    nomor: "08",
    nama: "Pojok Baca Ndalem Singosaren",
    inisial: "PB",
    logo: "/logo-pojok-baca.png",
    deskripsi:
      "Ruang membaca dan belajar untuk mendukung minat baca serta menambah wawasan masyarakat.",
  },
];

function KartuWilayah({ item }) {
  return (
    <Link
      to="/profil"
      className="group block h-full w-full overflow-hidden rounded-2xl border border-[#E8DDC8] bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-44 overflow-hidden bg-[#E8DDC8] sm:h-48">
        <img
          src={asset(item.foto)}
          alt={`Foto ${item.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="flex min-h-[180px] flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#94663D]">
          {item.label}
        </p>

        <h3 className="mt-2 text-lg font-bold text-[#30271F] sm:text-xl">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#756657]">
          {item.description}
        </p>

        <span className="mt-auto pt-4 text-sm font-semibold text-[#94663D] group-hover:underline">
          Jelajahi wilayah →
        </span>
      </div>
    </Link>
  );
}

function KartuKegiatan({ item }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-xl sm:p-7">
      <div className="flex items-start justify-between">
        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white p-2">
          {item.logo ? (
            <img
              src={asset(item.logo)}
              alt={`Logo ${item.nama}`}
              className="h-full w-full object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <span className="text-xl font-bold tracking-wide text-[#81512F]">
              {item.inisial}
            </span>
          )}
        </div>

        <span className="text-sm font-semibold tracking-widest text-[#F2CD91]/80">
          {item.nomor}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-bold leading-snug text-white sm:text-xl">
        {item.nama}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-white/80">
        {item.deskripsi}
      </p>
    </article>
  );
}

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative isolate flex min-h-[calc(100svh-94px)] w-full items-center overflow-hidden bg-[#30271F]">
        <img
          src={asset("/desa-singosaren.jpeg")}
          alt="Gerbang dan suasana lingkungan Kampung Singosaren"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#21180F]/90 via-[#30251A]/60 to-[#30251A]/10" />

        <div className="flex w-full items-center px-5 py-14 sm:px-8 sm:py-16 md:px-12 lg:px-16 lg:py-20 xl:px-20">
          <div className="w-full max-w-4xl">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <span className="h-[2px] w-8 shrink-0 bg-[#E6BE79] sm:w-10" />

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F2CD91] sm:text-sm">
                Website Kampung Singosaren
              </p>
            </div>

            <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-[#FFF9EF] sm:text-5xl md:text-6xl lg:text-7xl">
              Selamat Datang di
              <span className="mt-1 block text-[#F2CD91]">
                Kampung Singosaren
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#F8F0E4] sm:text-base sm:leading-8 md:text-lg">
              Jelajahi pesona Kampung Singosaren melalui kehidupan
              masyarakat, kekayaan budaya, serta beragam potensi yang tumbuh
              dan berkembang di kampung kami.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                to="/profil"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#81512F] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#98633D] sm:text-base"
              >
                Lihat Profil Kampung →
              </Link>

              <Link
                to="/kontak"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#F8F0E4]/80 bg-black/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15 sm:text-base"
              >
                Hubungi Kami →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEKILAS KAMPUNG */}
      <section className="w-full bg-[#F7F1E5] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#B68A54]" />

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#81512F] sm:text-sm">
              Mengenal Kampung Kami
            </p>

            <span className="h-[2px] w-8 bg-[#B68A54]" />
          </div>

          <h2 className="text-2xl font-bold leading-tight text-[#30271F] sm:text-3xl md:text-4xl lg:text-5xl">
            Sekilas Kampung{" "}
            <span className="text-[#94663D]">Singosaren</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#C9A36A]" />

          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-justify text-sm leading-7 text-[#65584A] sm:text-base sm:leading-8">
            <p>
              Kampung Singosaren merupakan salah satu lingkungan permukiman
              di kawasan Wirobrajan, Kota Yogyakarta. Kampung ini menjadi
              bagian dari kehidupan masyarakat perkotaan yang memiliki
              lingkungan, aktivitas, dan kebersamaan masyarakat yang khas.
            </p>

            <p>
              Melalui website ini, pengunjung maupun masyarakat dapat mengenal
              lebih dekat Kampung Singosaren, mulai dari profil wilayah,
              informasi setiap RT, hingga berbagai informasi mengenai
              lingkungan kampung.
            </p>
          </div>
        </div>
      </section>

      {/* JELAJAHI WILAYAH */}
      <section className="w-full overflow-hidden bg-[#F7F1E5] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#81512F] sm:text-sm">
              Informasi Wilayah
            </p>

            <h2 className="text-2xl font-bold leading-tight text-[#30271F] sm:text-3xl md:text-4xl">
              Jelajahi Wilayah{" "}
              <span className="text-[#94663D]">Kampung Singosaren</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#C9A36A]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#756657] sm:text-base">
              Kenali wilayah RW 12, mulai dari RT 52 hingga RT 56,
              serta informasi Kepala Kampung dan RW 12.
            </p>
          </div>

          <div className="wilayah-slider mt-10 flex gap-5 overflow-x-auto sm:mt-12">
            {wilayah.map((item) => (
              <div
                key={item.label}
                className="w-[85%] shrink-0 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <KartuWilayah item={item} />
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs text-[#8B7B69] sm:text-sm">
            Geser kartu ke samping untuk melihat wilayah lainnya.
          </p>
        </div>
      </section>

      {/* KEGIATAN WARGA */}
      <section className="relative isolate w-full overflow-hidden bg-[#30271F] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <img
          src={asset("/kegiatan-warga.png")}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-[#21180F]/75" />

        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2CD91] sm:text-sm">
              Kebersamaan dan Gotong Royong
            </p>

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Kegiatan Warga{" "}
              <span className="text-[#F2CD91]">Singosaren</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#F2CD91]" />

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              Kampung Singosaren memiliki berbagai organisasi dan
              kelompok kegiatan masyarakat yang berperan dalam
              bidang pemberdayaan keluarga, kesehatan, lingkungan,
              pertanian, kepemudaan, pendidikan, ekonomi, dan literasi.
            </p>
          </div>

          {/* DAFTAR KEGIATAN */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {kegiatanWarga.map((item) => (
              <KartuKegiatan key={item.nomor} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#30271F] text-[#F7F1E5]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
          {/* IDENTITAS KAMPUNG */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src={asset("/logo-singosaren.png")}
                alt="Logo Kampung Singosaren"
                className="h-14 w-14 rounded-full bg-white object-contain p-1"
              />

              <div>
                <h2 className="text-lg font-bold">
                  Kampung Singosaren
                </h2>
                <p className="text-sm text-[#D7C5AE]">
                  Yogyakarta
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#D7C5AE]">
              Mengenal lebih dekat Kampung Singosaren melalui informasi
              wilayah, kegiatan warga, dan potensi lingkungan kampung.
            </p>
          </div>

          {/* NAVIGASI */}
          <div>
            <h3 className="mb-4 text-base font-bold text-[#F2CD91]">
              Navigasi
            </h3>

            <ul className="space-y-3 text-sm text-[#D7C5AE]">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/profil" className="transition hover:text-white">
                  Profil Kampung
                </Link>
              </li>
              <li>
                <Link to="/potensi" className="transition hover:text-white">
                  Potensi Kampung
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="transition hover:text-white">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* INFORMASI WILAYAH */}
          <div>
            <h3 className="mb-4 text-base font-bold text-[#F2CD91]">
              Informasi Wilayah
            </h3>

            <p className="text-sm leading-7 text-[#D7C5AE]">
              RW 12 Kampung Singosaren
              <br />
              RT 52, RT 53, RT 54, RT 55, dan RT 56
              <br />
              Kelurahan Pakuncen
              <br />
              Kemantren Wirobrajan, Yogyakarta
            </p>

            <Link
              to="/kontak"
              className="mt-5 inline-flex items-center rounded-full bg-[#81512F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#98633D]"
            >
              Hubungi Kami →
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white/15 px-6 py-5 text-center">
          <p className="text-xs leading-6 text-[#D7C5AE] sm:text-sm">
            © {new Date().getFullYear()} Kampung Singosaren. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}
