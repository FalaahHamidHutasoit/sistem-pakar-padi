// app/page.js — BERANDA (halaman utama)
// Server Component biasa: tidak perlu 'use client' karena hanya
// menampilkan data, tidak ada tombol interaktif di sini.
import { DISEASES, GEJALA } from '../lib/data.js';

export default function Beranda() {
  const jumlahPenyakit = DISEASES.filter((p) => p.kode.startsWith('P')).length;
  const jumlahHama = DISEASES.filter((p) => p.kode.startsWith('H')).length;

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <p className="hero-kicker">
          Topik sudah diriset, ini hasilnya
        </p>
        <h1 className="hero-title">
          Sistem Pakar{' '}
          <span className="hero-accent">Diagnosis Hama &amp; Penyakit Padi</span>{' '}
          — pas 45 premis
        </h1>
        <p className="hero-text">
          Dari 8 kandidat topik yang dibandingkan,{' '}
          <strong>padi adalah pilihan paling aman</strong>: satu paper JATI
          2018 bahkan sudah memakai gejala sampai kode G48, pakarnya
          (penyuluh pertanian) ada di tiap kecamatan, dan salah diagnosis
          tidak membahayakan manusia. Di bawah ini bukan cuma rekomendasi —{' '}
          <strong>prototipe konsultasinya langsung bisa dicoba</strong>:
          centang gejala, atur keyakinan, mesin Forward Chaining +
          Certainty Factor-nya jalan beneran.
        </p>
      </section>

      {/* 4 kartu statistik */}
      <section className="stat-grid">
        <div className="stat-card">
          <div className="stat-number">{GEJALA.length}</div>
          <div className="stat-label">Premis / gejala (G01–G45)</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{DISEASES.length}</div>
          <div className="stat-label">
            Outcome: {jumlahPenyakit} penyakit + {jumlahHama} hama
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{DISEASES.length}</div>
          <div className="stat-label">Rule utama IF–THEN</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">FC + CF</div>
          <div className="stat-label">Forward Chaining + Certainty Factor</div>
        </div>
      </section>

      {/* Tombol-tombol: Mulai Konsultasi hanya ada di sini, di hero */}
      <div className="btn-row">
        <a href="/konsultasi" className="btn-primary">
          Mulai Konsultasi
        </a>
        <a href="/konsultasi" className="btn-outline">
          Daftar 45 Premis + Rule Lengkap
        </a>
        <a href="#kenapa" className="btn-outline">
          Bandingkan 8 Topik
        </a>
        <a href="#referensi" className="btn-outline">
          Lihat Referensi Jurnal
        </a>
      </div>

      {/* Kenapa bukan topik lain? */}
      <section id="kenapa" className="section">
        <h2 className="section-title">Kenapa bukan topik lain?</h2>
        <div className="explain-box">
          <p>
            <strong>Runner-up paling orisinal:</strong> Rekomendasi Karir IT
            (CareerPathES, PNJ 2026) — aman dan segar, tapi bobot CF
            minat ke karir lebih subjektif.
          </p>
          <p>
            <strong>Tetap aman meski pasaran:</strong> diagnosis kerusakan
            motor matic injeksi dan kerusakan laptop — pakar gampang ditemui,
            tapi topiknya sudah sangat sering dipakai.
          </p>
          <p>
            <strong>Hati-hati:</strong> penyakit kulit dan skrining kesehatan
            mental hanya layak sebagai deteksi awal, bukan diagnosis — wajib
            ada disclaimer dan validasi dokter atau psikolog.
          </p>
        </div>
      </section>

      {/* 9 Kesimpulan sebagai kartu */}
      <section className="section">
        <h2 className="section-title">9 Kesimpulan</h2>
        <div className="card-grid">
          {DISEASES.map((p) => (
            <article key={p.kode} className="card">
              <h3 className="card-title">
                {p.kode} — {p.nama} ({p.gejala.length} gejala)
              </h3>
              <p>{p.deskripsi}</p>
              <p>
                <strong>Solusi:</strong> {p.solusi}
              </p>
            </article>
          ))}
        </div>
        <p className="note">
          Catatan: bobot CF di kerangka ini masih nilai contoh. Wajib diganti
          dari hasil wawancara pakar sebelum dipakai untuk sidang.
        </p>
      </section>

      {/* Referensi */}
      <section id="referensi" className="section">
        <h2 className="section-title">Referensi Jurnal</h2>
        <div className="explain-box">
          <p>
            Iskandar (ITN Malang, JATI 2018) — Sistem pakar hama penyakit
            padi, CF + Forward Chaining, gejala sampai kode G48.
          </p>
          <p>
            Agustian &amp; Hindarto (UMSIDA, JATI 2026) — Penyakit padi:
            blas, hawar daun bakteri, hawar pelepah, tungro, bercak coklat,
            bercak bergaris.
          </p>
          <p>
            Fikri dkk. (Politeknik Negeri Jakarta, Multinetics 2026) —
            CareerPathES, rekomendasi karir IT dengan Forward Chaining + CF.
          </p>
        </div>
      </section>
    </div>
  );
}
