// import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
// import Home from "./pages/Home";
// import Profil from "./pages/Profil";
// import Potensi from "./pages/Potensi";
// import Kontak from "./pages/Kontak";

// // ==========================================
// // FUNGSI PATH GAMBAR UNTUK GITHUB PAGES
// // ==========================================

// const asset = (path) =>
//   `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

// function App() {
//   const linkClass = ({ isActive }) =>
//     `rounded-lg px-3 py-2.5 text-base font-medium transition-colors sm:text-lg ${
//       isActive
//         ? "bg-[#E8DDC8] text-[#654B35]"
//         : "text-[#40372E] hover:bg-[#E8DDC8]"
//     }`;

//   return (
//     <BrowserRouter>
//       <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F1E5] text-[#30271F]">

//         {/* NAVBAR */}

//         <header className="w-full border-b border-[#E7DDCB]">
//           <nav className="grid w-full grid-cols-2 items-center gap-y-4 px-5 py-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:px-10 lg:px-16 xl:px-20">

//             {/* LOGO SEBELAH KIRI */}

//             <NavLink
//               to="/"
//               className="flex min-w-0 items-center gap-2 sm:gap-3"
//             >
//               <img
//                 src={asset("logo-singosaren.png")}
//                 alt="Logo Kampung Singosaren"
//                 className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14"
//               />

//               <span className="text-base font-bold tracking-tight text-[#30271F] sm:text-2xl lg:text-3xl">
//                 Kampung Singosaren
//               </span>
//             </NavLink>

//             {/* MENU NAVIGASI DI TENGAH */}

//             <div className="col-span-2 flex flex-wrap items-center justify-center gap-4 sm:gap-5 md:col-span-1 md:gap-2 lg:gap-6">
//               <NavLink to="/" end className={linkClass}>
//                 Beranda
//               </NavLink>

//               <NavLink to="/profil" className={linkClass}>
//                 Profil Desa
//               </NavLink>

//               <NavLink to="/potensi" className={linkClass}>
//                 Potensi
//               </NavLink>
//             </div>

//             {/* TOMBOL KONTAK DI SEBELAH KANAN */}

//             <div className="flex justify-end md:col-start-3 md:row-start-1">
//               <NavLink
//                 to="/kontak"
//                 aria-label="Kontak"
//                 className="inline-flex items-center gap-2 rounded-full bg-[#654B35] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4D3828]"
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="18"
//                   height="18"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   aria-hidden="true"
//                 >
//                   <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
//                 </svg>

//                 <span>Kontak</span>
//               </NavLink>
//             </div>

//           </nav>
//         </header>

//         {/* KONTEN HALAMAN */}

//         <main className="w-full">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/profil" element={<Profil />} />
//             <Route path="/potensi" element={<Potensi />} />
//             <Route path="/kontak" element={<Kontak />} />
//           </Routes>
//         </main>

//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;

import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Potensi from "./pages/Potensi";
import Kontak from "./pages/Kontak";

// ==========================================
// FUNGSI PATH GAMBAR UNTUK GITHUB PAGES
// ==========================================

const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

function App() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  // ==========================================
  // STYLE NAVBAR DESKTOP
  // ==========================================

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2.5 text-base font-medium transition-colors sm:text-lg ${
      isActive
        ? "bg-[#E8DDC8] text-[#654B35]"
        : "text-[#40372E] hover:bg-[#E8DDC8]"
    }`;

  // ==========================================
  // STYLE MENU SIDEBAR MOBILE
  // ==========================================

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-xl px-5 py-4 text-base font-semibold transition-colors ${
      isActive
        ? "bg-[#E8DDC8] text-[#654B35]"
        : "text-[#40372E] hover:bg-[#E8DDC8]"
    }`;

  const tutupMenu = () => {
    setMenuTerbuka(false);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F1E5] text-[#30271F]">

        {/* ====================================== */}
        {/* NAVBAR */}
        {/* ====================================== */}

        <header className="relative z-40 w-full border-b border-[#E7DDCB] bg-[#F7F1E5]">
          <nav className="grid w-full grid-cols-[1fr_auto] items-center gap-y-4 px-5 py-4 sm:px-8 sm:py-5 md:grid-cols-[1fr_auto_1fr] md:px-10 lg:px-16 xl:px-20">

            {/* LOGO SEBELAH KIRI */}

            <NavLink
              to="/"
              onClick={tutupMenu}
              className="flex min-w-0 items-center gap-2 sm:gap-3"
            >
              <img
                src={asset("logo-singosaren.png")}
                alt="Logo Kampung Singosaren"
                className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14"
              />

              <span className="text-base font-bold tracking-tight text-[#30271F] sm:text-2xl lg:text-3xl">
                Kampung Singosaren
              </span>
            </NavLink>

            {/* MENU NAVIGASI DESKTOP */}

            <div className="hidden items-center justify-center gap-2 md:flex lg:gap-6">
              <NavLink to="/" end className={linkClass}>
                Beranda
              </NavLink>

              <NavLink to="/profil" className={linkClass}>
                Profil Desa
              </NavLink>

              <NavLink to="/potensi" className={linkClass}>
                Potensi
              </NavLink>
            </div>

            {/* TOMBOL KONTAK DESKTOP */}

            <div className="hidden justify-end md:flex">
              <NavLink
                to="/kontak"
                aria-label="Kontak"
                className="inline-flex items-center gap-2 rounded-full bg-[#654B35] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4D3828]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                </svg>

                <span>Kontak</span>
              </NavLink>
            </div>

            {/* TOMBOL HAMBURGER MOBILE */}

            <button
              type="button"
              onClick={() => setMenuTerbuka(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuTerbuka}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7DDCB] text-[#654B35] transition-colors hover:bg-[#E8DDC8] md:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>

          </nav>
        </header>

        {/* ====================================== */}
        {/* SIDEBAR MOBILE */}
        {/* ====================================== */}

        <div
          className={`fixed inset-0 z-50 md:hidden ${
            menuTerbuka
              ? "visible"
              : "invisible pointer-events-none"
          }`}
        >

          {/* BACKGROUND GELAP */}

          <button
            type="button"
            onClick={tutupMenu}
            aria-label="Tutup menu"
            className={`absolute inset-0 h-full w-full bg-black/50 transition-opacity duration-300 ${
              menuTerbuka ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* PANEL SIDEBAR */}

          <aside
            className={`absolute left-0 top-0 flex h-full w-[280px] max-w-[85%] flex-col bg-[#F7F1E5] shadow-2xl transition-transform duration-300 ease-in-out ${
              menuTerbuka
                ? "translate-x-0"
                : "-translate-x-full"
            }`}
          >

            {/* HEADER SIDEBAR */}

            <div className="flex items-center justify-between border-b border-[#E7DDCB] px-5 py-6">

              <div className="flex items-center gap-3">
                <img
                  src={asset("logo-singosaren.png")}
                  alt="Logo Kampung Singosaren"
                  className="h-12 w-12 object-contain"
                />

                <span className="text-base font-bold leading-6 text-[#30271F]">
                  Kampung
                  <br />
                  Singosaren
                </span>
              </div>

              {/* TOMBOL TUTUP */}

              <button
                type="button"
                onClick={tutupMenu}
                aria-label="Tutup sidebar"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#654B35] transition-colors hover:bg-[#E8DDC8]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

            </div>

            {/* DAFTAR MENU */}

            <nav className="flex flex-1 flex-col gap-2 px-5 py-7">

              <p className="mb-3 px-5 text-xs font-bold uppercase tracking-[0.2em] text-[#94663D]">
                Menu Navigasi
              </p>

              <NavLink
                to="/"
                end
                onClick={tutupMenu}
                className={mobileLinkClass}
              >
                Beranda
              </NavLink>

              <NavLink
                to="/profil"
                onClick={tutupMenu}
                className={mobileLinkClass}
              >
                Profil Desa
              </NavLink>

              <NavLink
                to="/potensi"
                onClick={tutupMenu}
                className={mobileLinkClass}
              >
                Potensi
              </NavLink>

              <NavLink
                to="/kontak"
                onClick={tutupMenu}
                className="mt-4 flex items-center justify-center gap-3 rounded-full bg-[#654B35] px-5 py-4 font-semibold text-white transition-colors hover:bg-[#4D3828]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                </svg>

                Kontak
              </NavLink>

            </nav>

            {/* FOOTER SIDEBAR */}

            <div className="border-t border-[#E7DDCB] px-6 py-6">
              <p className="text-sm font-bold text-[#81512F]">
                Rukun Warga, Guyub, Maju
              </p>

              <p className="mt-2 text-xs leading-6 text-[#6F6255]">
                RW 12 Kampung Singosaren
                <br />
                Pakuncen, Wirobrajan, Yogyakarta
              </p>
            </div>

          </aside>
        </div>

        {/* ====================================== */}
        {/* KONTEN HALAMAN */}
        {/* ====================================== */}

        <main className="w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profil" element={<Profil />} />
            <Route path="/potensi" element={<Potensi />} />
            <Route path="/kontak" element={<Kontak />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
