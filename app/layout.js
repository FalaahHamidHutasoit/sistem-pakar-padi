// app/layout.js — kerangka dasar semua halaman.
// File ini wajib ada di Next.js App Router.
import './globals.css';

export const metadata = {
  title: 'Sistem Pakar Padi — Diagnosis Hama & Penyakit',
  description:
    'Sistem pakar diagnosis hama dan penyakit tanaman padi dengan Forward Chaining + Certainty Factor. 45 gejala, 9 kesimpulan.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        {/* Navbar: brand di kiri, link Konsultasi di kanan.
            Tombol "Mulai Konsultasi" TIDAK ada di navbar — tombol itu
            hanya ada di hero beranda (app/page.js).
            Tidak ada fitur Admin — contoh dosen tidak memakainya. */}
        <header className="navbar">
          <div className="navbar-inner">
            <a href="/" className="navbar-brand">
              Sistem Pakar Padi
            </a>
            <nav className="navbar-links">
              <a href="/konsultasi">Konsultasi</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
