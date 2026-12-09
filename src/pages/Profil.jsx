import { useState } from "react";
import { Link } from "react-router-dom";

// ==========================================
// FUNGSI PATH GAMBAR UNTUK GITHUB PAGES
// ==========================================

const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

// ==========================================
// DATA INFORMASI WILAYAH
// ==========================================

const informasiWilayah = [
  {
    icon: "📍",
    label: "Kelurahan",
    value: "Pakuncen",
  },
  {
    icon: "🏘️",
    label: "Kemantren",
    value: "Wirobrajan",
  },
  {
    icon: "🌆",
    label: "Kota",
    value: "Yogyakarta",
  },
  {
    icon: "🤝",
    label: "Karakteristik Lingkungan",
    value: "Permukiman dan kebersamaan warga",
  },
];

// ==========================================
// DATA PEMBAGIAN WILAYAH RT
// ==========================================

const dataRT = [
  {
    nomor: "RT 52",
    warna: "#A6CF91",
    deskripsi:
      "RT 52 merupakan salah satu bagian wilayah RW 12 Kampung Singosaren. Wilayah ini menjadi bagian dari lingkungan permukiman dengan aktivitas sosial dan kehidupan bertetangga.",
    kegiatan: [
      "Kegiatan kemasyarakatan",
      "Kerja bakti lingkungan",
      "Pertemuan warga",
    ],
  },
  {
    nomor: "RT 53",
    warna: "#F4D86A",
    deskripsi:
      "RT 53 merupakan bagian dari wilayah RW 12 Kampung Singosaren. Kehidupan masyarakatnya menjadi bagian dari kebersamaan dan aktivitas lingkungan kampung.",
    kegiatan: [
      "Kegiatan kemasyarakatan",
      "Kerja bakti lingkungan",
      "Pertemuan warga",
    ],
  },
  {
    nomor: "RT 54",
    warna: "#C7A0D9",
    deskripsi:
      "RT 54 merupakan salah satu lingkungan RT yang berada di bawah wilayah RW 12 Kampung Singosaren. Warga turut berperan dalam menjaga hubungan sosial dan kenyamanan lingkungan.",
    kegiatan: [
      "Kegiatan kemasyarakatan",
      "Kerja bakti lingkungan",
      "Pertemuan warga",
    ],
  },
  {
    nomor: "RT 55",
    warna: "#F4B477",
    deskripsi:
      "RT 55 menjadi bagian dari pembagian wilayah administrasi lingkungan RW 12 Kampung Singosaren. Kebersamaan warga menjadi bagian penting dalam kehidupan masyarakat.",
    kegiatan: [
      "Kegiatan kemasyarakatan",
      "Kerja bakti lingkungan",
      "Pertemuan warga",
    ],
  },
  {
    nomor: "RT 56",
    warna: "#73C6E2",
    deskripsi:
      "RT 56 merupakan bagian dari wilayah RW 12 Kampung Singosaren. Lingkungan ini menjadi salah satu bagian dari kehidupan masyarakat dan kegiatan bersama warga.",
    kegiatan: [
      "Kegiatan kemasyarakatan",
      "Kerja bakti lingkungan",
      "Pertemuan warga",
    ],
  },
];

// ==========================================
// KOMPONEN ORNAMEN WAYANG
// ==========================================

function OrnamenWayang({ posisi }) {
  return (
    <img
      src={asset("gunungan-wayang-transparan.png")}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 hidden w-72 -translate-y-1/2 object-contain opacity-35 xl:block 2xl:w-96 ${
        posisi === "kiri"
          ? "left-2 -rotate-6"
          : "right-2 rotate-6"
      }`}
    />
  );
}

// ==========================================
// KOMPONEN KARTU RT
// ==========================================

function KartuRT({ item, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#E8DDC8] bg-white text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div
        className="h-2 w-full"
        style={{ backgroundColor: item.warna }}
      />

      <div className="p-6">
        <div className="flex items-center justify-between">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
            style={{
              backgroundColor: `${item.warna}40`,
            }}
          >
            🏘️
          </span>

          <span className="text-2xl text-[#94663D] transition group-hover:translate-x-1">
            →
          </span>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#94663D]">
          Wilayah RW 12
        </p>

        <h3 className="mt-2 text-2xl font-bold text-[#30271F]">
          {item.nomor}
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#756657]">
          Lihat informasi wilayah dan lingkungan {item.nomor}.
        </p>

        <div className="mt-5 border-t border-[#E8DDC8] pt-4">
          <span className="text-sm font-semibold text-[#94663D] group-hover:underline">
            Lihat detail wilayah →
          </span>
        </div>
      </div>
    </button>
  );
}

// ==========================================
// KOMPONEN POPUP INFORMASI RT
// ==========================================

function ModalRT({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-modal-rt"
        className="relative my-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-3 w-full"
          style={{ backgroundColor: item.warna }}
        />

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#94663D]">
                Informasi Wilayah
              </p>

              <h2
                id="judul-modal-rt"
                className="mt-2 text-3xl font-bold text-[#30271F]"
              >
                {item.nomor}
              </h2>

              <p className="mt-1 text-sm text-[#756657]">
                Kampung Singosaren · RW 12
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup informasi"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F1E5] text-xl text-[#81512F] transition hover:bg-[#E8DDC8]"
            >
              ×
            </button>
          </div>

          <div
            className="mt-6 rounded-2xl p-5"
            style={{ backgroundColor: `${item.warna}30` }}
          >
            <p className="text-sm leading-7 text-[#65584A]">
              {item.deskripsi}
            </p>
          </div>

          <div className="mt-7">
            <h3 className="text-lg font-bold text-[#30271F]">
              Kegiatan Lingkungan
            </h3>

            <p className="mt-1 text-sm text-[#756657]">
              Beberapa contoh kegiatan kemasyarakatan di lingkungan RT.
            </p>

            <div className="mt-4 space-y-3">
              {item.kegiatan.map((kegiatan) => (
                <div
                  key={kegiatan}
                  className="flex items-center gap-3 rounded-xl bg-[#F7F1E5] p-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#94663D]">
                    ✓
                  </span>

                  <p className="text-sm font-medium text-[#65584A]">
                    {kegiatan}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-[#E8DDC8] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#94663D]">
              Wilayah Administrasi
            </p>

            <p className="mt-2 font-bold text-[#30271F]">
              RW 12 Kampung Singosaren
            </p>

            <p className="mt-1 text-sm leading-6 text-[#756657]">
              Kelurahan Pakuncen, Kemantren Wirobrajan,
              Kota Yogyakarta.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-7 w-full rounded-full bg-[#81512F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#98633D]"
          >
            Tutup Informasi
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// HALAMAN PROFIL
// ==========================================

export default function Profil() {
  const [rtTerpilih, setRtTerpilih] = useState(null);

  return (
    <div className="w-full overflow-hidden">

      {/* ================================== */}
      {/* HERO PROFIL KAMPUNG */}
      {/* ================================== */}

      <section className="relative isolate flex min-h-[560px] w-full items-center overflow-hidden bg-[#30271F] sm:min-h-[620px] lg:min-h-[680px]">
        <img
          src={asset("profil-singosaren.jpeg")}
          alt="Suasana lingkungan Kampung Singosaren"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#21180F]/85 via-[#30251A]/55 to-[#30251A]/10" />

        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F2CD91]" />

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2CD91] sm:text-sm">
                Mengenal Lebih Dekat
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#FFF9EF] sm:text-5xl md:text-6xl lg:text-7xl">
              Mengenal Lingkungan
              <span className="mt-2 block text-[#F2CD91]">
                Kampung Singosaren
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#FFF9EF]/95 sm:text-base sm:leading-8">
              Berada di Kelurahan Pakuncen, Kemantren Wirobrajan,
              Kota Yogyakarta, Kampung Singosaren merupakan lingkungan
              permukiman yang tumbuh melalui kehidupan bertetangga,
              kebersamaan warga, dan beragam kegiatan kemasyarakatan.
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#FFF9EF]/85 sm:text-base sm:leading-8">
              Kenali lebih jauh karakteristik wilayah, pembagian
              lingkungan, serta kehidupan sosial yang menjadi bagian
              dari keseharian masyarakat Kampung Singosaren.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/potensi"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#81512F] px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#98633D] sm:text-base"
              >
                Lihat Potensi Kampung →
              </Link>

              <a
                href="#tentang-kampung"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/80 bg-black/10 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/15 sm:text-base"
              >
                Kenali Lingkungan ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================== */}
      {/* PENGENALAN LINGKUNGAN */}
      {/* ================================== */}

      <section
        id="tentang-kampung"
        className="w-full bg-[#F7F1E5] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#81512F] sm:text-sm">
              Gambaran Wilayah
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl">
              Lingkungan yang Tumbuh dalam
              <span className="text-[#94663D]"> Kebersamaan</span>
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#C9A36A]" />

            <p className="mt-6 text-justify text-sm leading-7 text-[#65584A] sm:text-base sm:leading-8">
              Kampung Singosaren merupakan bagian dari kawasan
              perkotaan Yogyakarta dengan kehidupan lingkungan yang
              dekat dengan aktivitas sehari-hari masyarakat. Hubungan
              antarwarga, kepedulian terhadap lingkungan, dan kegiatan
              bersama menjadi bagian penting dalam membangun suasana
              kampung yang nyaman dan harmonis.
            </p>

            <p className="mt-4 text-justify text-sm leading-7 text-[#65584A] sm:text-base sm:leading-8">
              Melalui pengenalan profil ini, masyarakat dan pengunjung
              dapat memperoleh gambaran mengenai wilayah Kampung
              Singosaren, termasuk lingkungan RT dan RW serta kegiatan
              sosial yang melibatkan warga.
            </p>
          </div>

          {/* INFORMASI WILAYAH */}

          <div className="rounded-3xl border border-[#E8DDC8] bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-bold text-[#30271F] sm:text-2xl">
              Informasi Wilayah
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#756657]">
              Gambaran umum lokasi Kampung Singosaren.
            </p>

            <div className="mt-6 space-y-4">
              {informasiWilayah.map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 rounded-2xl bg-[#F7F1E5] p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                    {item.icon}
                  </span>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#94663D]">
                      {item.label}
                    </p>

                    <p className="mt-1 font-semibold text-[#30271F]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================== */}
      {/* SEJARAH KAMPUNG SINGOSAREN */}
      {/* ================================== */}

      <section className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <OrnamenWayang posisi="kiri" />
          <OrnamenWayang posisi="kanan" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#81512F] sm:text-sm">
              Jejak Perjalanan Kampung
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl md:text-5xl">
              Sejarah Kampung{" "}
              <span className="text-[#94663D]">Singosaren</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#C9A36A]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#756657] sm:text-base">
              Mengenal asal-usul nama dan perjalanan Kampung Singosaren
              sebagai bagian dari kehidupan masyarakat Yogyakarta.
            </p>
          </div>

          <div className="mt-12 rounded-3xl border border-[#E8DDC8] bg-[#F7F1E5] p-6 shadow-sm sm:p-10 lg:p-12">
            <div className="space-y-7 text-justify text-sm leading-8 text-[#65584A] sm:text-base sm:leading-9">
              <p>
                Kampung Singosaren merupakan salah satu kampung yang
                berada di Kelurahan Pakuncen, Kemantren Wirobrajan,
                Kota Yogyakarta, Daerah Istimewa Yogyakarta. Kampung
                ini memiliki sejarah yang berkaitan dengan perkembangan
                wilayah Yogyakarta dan kehidupan masyarakatnya dari
                masa ke masa.
              </p>

              <p>
                Berdasarkan catatan sejarah penamaan kampung di Kota
                Yogyakarta, nama Singosaren dikaitkan dengan sosok
                bangsawan Keraton Yogyakarta, yaitu BPH Singasari,
                putra Hamengkubuwana II. Nama tersebut kemudian menjadi
                identitas wilayah yang dikenal sebagai Kampung Singosaren.
              </p>

              <p>
                Seiring berjalannya waktu, Kampung Singosaren berkembang
                menjadi lingkungan permukiman yang menjadi tempat tinggal
                dan ruang kehidupan masyarakat. Berbagai kegiatan
                kemasyarakatan menjadi bagian penting dalam menjaga
                hubungan antarwarga, memperkuat kebersamaan, serta
                melestarikan nilai gotong royong.
              </p>

              <p>
                Hingga saat ini, semangat kebersamaan masyarakat menjadi
                bagian penting dalam kehidupan Kampung Singosaren.
                Melalui partisipasi warga dan berbagai kegiatan
                lingkungan, masyarakat terus berupaya menjaga
                keharmonisan serta mendorong kemajuan kampung agar
                tetap nyaman dan berkembang bagi generasi mendatang.
              </p>
            </div>

            <div className="mt-10 border-t border-[#DCCBAE] pt-7">
              <p className="text-center text-base font-semibold italic leading-7 text-[#81512F] sm:text-lg">
                "Rukun Warga, Guyub, Maju"
              </p>

              <p className="mt-2 text-center text-xs text-[#8B7B69] sm:text-sm">
                Semangat kebersamaan Kampung Singosaren
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================== */}
      {/* PEMBAGIAN WILAYAH */}
      {/* ================================== */}

      <section
        id="pembagian-wilayah"
        className="w-full bg-[#F7F1E5] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">

          {/* JUDUL DAN PENJELASAN */}

          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#81512F] sm:text-sm">
              Mengenal Wilayah Kami
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl md:text-5xl">
              Pembagian Wilayah{" "}
              <span className="text-[#94663D]">Kampung Singosaren</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#C9A36A]" />

            <p className="mx-auto mt-5 text-sm leading-7 text-[#756657] sm:text-base sm:leading-8">
              Kampung Singosaren memiliki wilayah lingkungan RW 12
              yang terbagi menjadi lima Rukun Tetangga (RT), yaitu
              RT 52, RT 53, RT 54, RT 55, dan RT 56. Pembagian wilayah
              ini menjadi bagian dari pengorganisasian lingkungan
              masyarakat untuk mendukung koordinasi, komunikasi,
              serta pelaksanaan kegiatan kemasyarakatan.
            </p>
          </div>

          {/* PETA WILAYAH */}

          <div className="mt-12 overflow-hidden rounded-3xl border border-[#E8DDC8] bg-white p-3 shadow-md sm:p-5">
            <div className="mb-4 flex flex-col justify-between gap-2 px-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold text-[#30271F] sm:text-xl">
                  Peta Wilayah Kampung Singosaren
                </h3>

                <p className="mt-1 text-sm text-[#756657]">
                  Kelurahan Pakuncen, Kemantren Wirobrajan.
                </p>
              </div>

              <span className="w-fit rounded-full bg-[#F7F1E5] px-4 py-2 text-xs font-semibold text-[#81512F]">
                RW 12 · 5 RT
              </span>
            </div>

            <img
              src={asset("peta-wilayah-singosaren.jpeg")}
              alt="Peta pembagian wilayah RT 52 sampai RT 56 Kampung Singosaren"
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>

          {/* KARTU RT */}

          <div className="mt-16">
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#94663D]">
                Wilayah Rukun Tetangga
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#30271F] sm:text-3xl">
                Jelajahi Setiap Wilayah RT
              </h3>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#756657]">
                Pilih salah satu kartu di bawah ini untuk melihat
                informasi lebih lanjut mengenai masing-masing wilayah RT.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {dataRT.map((item) => (
                <KartuRT
                  key={item.nomor}
                  item={item}
                  onClick={() => setRtTerpilih(item)}
                />
              ))}
            </div>
          </div>

          {/* INFORMASI RW */}

          <div className="mt-12 rounded-3xl bg-[#30271F] p-6 text-white shadow-lg sm:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2CD91]">
                  Wilayah Induk
                </p>

                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Rukun Warga 12
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
                  RW 12 merupakan wilayah yang menaungi lima RT
                  di Kampung Singosaren. Koordinasi antarwilayah
                  menjadi bagian penting dalam mendukung kegiatan,
                  komunikasi, dan kebersamaan masyarakat.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-white/10 p-5">
                <span className="text-4xl">🏘️</span>

                <div>
                  <p className="text-3xl font-bold text-[#F2CD91]">
                    5 RT
                  </p>

                  <p className="text-xs text-white/70">
                    Dalam RW 12
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================== */}
      {/* VISI DAN MISI KAMPUNG */}
      {/* ================================== */}

      <section
        id="visi-misi"
        className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
      >
        {/* ORNAMEN WAYANG */}

        <div className="pointer-events-none absolute inset-0">
          <OrnamenWayang posisi="kiri" />
          <OrnamenWayang posisi="kanan" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">

          {/* JUDUL */}

          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#81512F] sm:text-sm">
              Arah dan Tujuan Kampung
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#30271F] sm:text-4xl md:text-5xl">
              Visi dan Misi{" "}
              <span className="text-[#94663D]">Kampung Singosaren</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#C9A36A]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#756657] sm:text-base">
              Sebagai pedoman dalam membangun lingkungan kampung yang
              harmonis, nyaman, dan berkembang, diperlukan visi dan misi
              yang menjadi arah bersama bagi masyarakat Kampung Singosaren.
            </p>
          </div>

          {/* KONTEN VISI DAN MISI */}

          <div className="mt-12 grid gap-7 lg:grid-cols-2 lg:gap-8">

            {/* VISI */}

            <div className="relative overflow-hidden rounded-3xl bg-[#30271F] p-7 text-white shadow-lg sm:p-10">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/5" />

              <div className="relative z-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2CD91]/15 text-3xl">
                  ✨
                </div>

                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2CD91]">
                  Visi Kampung
                </p>

                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Mewujudkan Kampung Singosaren yang
                </h3>

                <p className="mt-5 text-lg font-medium leading-8 text-[#F2CD91] sm:text-xl sm:leading-9">
                  Rukun, guyub, nyaman, aman, dan sejahtera melalui
                  semangat kebersamaan serta partisipasi aktif seluruh warga.
                </p>

                <div className="mt-8 h-px w-full bg-white/20" />

                <p className="mt-5 text-sm leading-7 text-white/70">
                  Visi ini menjadi gambaran kondisi lingkungan yang ingin
                  diwujudkan bersama oleh masyarakat Kampung Singosaren.
                </p>
              </div>
            </div>

            {/* MISI */}

            <div className="rounded-3xl border border-[#E8DDC8] bg-[#F7F1E5] p-7 shadow-sm sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl">
                🎯
              </div>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#94663D]">
                Misi Kampung
              </p>

              <h3 className="mt-3 text-2xl font-bold text-[#30271F] sm:text-3xl">
                Langkah Bersama Membangun Kampung
              </h3>

              <div className="mt-7 space-y-5">
                {[
                  "Meningkatkan kerukunan, kepedulian, dan hubungan kekeluargaan antarwarga.",
                  "Mendorong partisipasi masyarakat dalam kegiatan sosial dan kemasyarakatan.",
                  "Menjaga kebersihan, keamanan, serta kenyamanan lingkungan kampung.",
                  "Mengembangkan potensi dan sumber daya masyarakat untuk mendukung kemajuan kampung.",
                  "Memperkuat komunikasi dan koordinasi antara pengurus RW, RT, dan seluruh warga.",
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-bold text-[#94663D] shadow-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="pt-1 text-sm leading-7 text-[#65584A] sm:text-base">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SEMBOYAN KAMPUNG */}

          <div className="mt-10 rounded-2xl border border-[#E8DDC8] bg-white px-6 py-7 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#94663D]">
              Semangat Bersama
            </p>

            <h3 className="mt-3 text-xl font-bold italic text-[#81512F] sm:text-2xl">
              "Rukun Warga, Guyub, Maju"
            </h3>

            <p className="mt-2 text-sm text-[#756657]">
              Bersama membangun Kampung Singosaren yang lebih baik.
            </p>
          </div>
        </div>
      </section>

      {/* ================================== */}
      {/* FOOTER */}
      {/* ================================== */}

      <footer className="w-full bg-[#211A14] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

            {/* IDENTITAS KAMPUNG */}

            <div className="lg:col-span-2">
              <div className="flex items-center gap-4">
                <img
                  src={asset("logo-singosaren.png")}
                  alt="Logo Kampung Singosaren"
                  className="h-16 w-16 object-contain"
                />

                <div>
                  <h3 className="text-xl font-bold text-[#F2CD91]">
                    Kampung Singosaren
                  </h3>

                  <p className="mt-1 text-xs text-white/60">
                    Kelurahan Pakuncen, Kemantren Wirobrajan
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
                Website informasi Kampung Singosaren sebagai media
                untuk mengenal profil wilayah, pembagian RT dan RW,
                potensi kampung, serta berbagai informasi kegiatan
                masyarakat.
              </p>
            </div>

            {/* NAVIGASI */}

            <div>
              <h3 className="text-base font-bold text-[#F2CD91]">
                Navigasi
              </h3>

              <ul className="mt-5 space-y-3 text-sm text-white/65">
                <li>
                  <Link
                    to="/"
                    className="transition hover:text-[#F2CD91]"
                  >
                    Beranda
                  </Link>
                </li>

                <li>
                  <Link
                    to="/profil"
                    className="transition hover:text-[#F2CD91]"
                  >
                    Profil Kampung
                  </Link>
                </li>

                <li>
                  <a
                    href="#pembagian-wilayah"
                    className="transition hover:text-[#F2CD91]"
                  >
                    Pembagian Wilayah
                  </a>
                </li>

                <li>
                  <a
                    href="#visi-misi"
                    className="transition hover:text-[#F2CD91]"
                  >
                    Visi dan Misi
                  </a>
                </li>

                <li>
                  <Link
                    to="/potensi"
                    className="transition hover:text-[#F2CD91]"
                  >
                    Potensi Kampung
                  </Link>
                </li>

                <li>
                  <Link
                    to="/kontak"
                    className="transition hover:text-[#F2CD91]"
                  >
                    Kontak
                  </Link>
                </li>
              </ul>
            </div>

            {/* INFORMASI WILAYAH */}

            <div>
              <h3 className="text-base font-bold text-[#F2CD91]">
                Informasi Wilayah
              </h3>

              <div className="mt-5 space-y-4 text-sm text-white/65">
                <div className="flex gap-3">
                  <span>📍</span>

                  <p>
                    Kelurahan Pakuncen,
                    <br />
                    Kemantren Wirobrajan,
                    <br />
                    Kota Yogyakarta.
                  </p>
                </div>

                <div className="flex gap-3">
                  <span>🏘️</span>

                  <p>
                    RW 12
                    <br />
                    RT 52, 53, 54, 55, dan 56
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* GARIS PEMISAH */}

          <div className="mt-12 border-t border-white/15 pt-6">
            <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <p className="text-xs text-white/50">
                © {new Date().getFullYear()} Kampung Singosaren. Hak cipta dilindungi.
              </p>

              <p className="text-xs text-white/50">
                Rukun Warga, Guyub, Maju
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* ================================== */}
      {/* POPUP INFORMASI RT */}
      {/* ================================== */}

      <ModalRT
        item={rtTerpilih}
        onClose={() => setRtTerpilih(null)}
      />

    </div>
  );
}
