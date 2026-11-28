// app/admin/page.js — HALAMAN ADMIN (PLACEHOLDER)
// Tujuan halaman ini di kerangka: membuktikan koneksi Supabase
// jalan dan menampilkan daftar gejala + penyakit dari database.
// CRUD lengkap (tambah / edit / hapus) BELUM dibuat — lihat TODO.
//
// Kalau .env.local belum diisi, halaman ini menampilkan data lokal
// dari lib/data.js sebagai contoh, supaya halaman tidak crash.

import { supabase } from '../../lib/supabase.js';
import { DISEASES, GEJALA } from '../../lib/data.js';

export default async function Admin() {
  let gejalaDb = null;
  let penyakitDb = null;
  let pesan = '';

  // Coba baca dari Supabase. Kalau gagal, tampilkan data lokal.
  if (supabase) {
    const hasilGejala = await supabase
      .from('gejala')
      .select('kode, nama')
      .order('kode');
    const hasilPenyakit = await supabase
      .from('penyakit')
      .select('kode, nama')
      .order('kode');

    if (!hasilGejala.error && !hasilPenyakit.error) {
      gejalaDb = hasilGejala.data;
      penyakitDb = hasilPenyakit.data;
    } else {
      pesan =
        'Gagal membaca Supabase (cek apakah sql/schema.sql + sql/seed.sql sudah dijalankan). Menampilkan data lokal sebagai contoh.';
    }
  } else {
    pesan =
      'Supabase belum terhubung (isi .env.local dulu). Menampilkan data lokal sebagai contoh.';
  }

  const gejalaTampil = gejalaDb || GEJALA;
  const penyakitTampil = penyakitDb || DISEASES;

  return (
    <div>
      <h1>Admin — Data Pakar</h1>

      {/* Penjelasan: halaman admin buat apa */}
      <section className="explain-box">
        <h2 className="card-title">Admin buat apa?</h2>
        <p>
          Halaman ini untuk pakar atau admin mengelola data sistem pakar —
          gejala, penyakit, rule, dan bobot CF — tanpa mengubah kode.
          Misalnya kalau ada gejala baru, bobot MB dari hasil wawancara
          pakar berubah, atau ada penyakit yang perlu diperbaiki solusinya,
          semuanya diubah dari halaman ini, bukan dari file kode.
        </p>
        <p>
          Saat ini halaman ini masih placeholder: hanya menampilkan daftar
          dari Supabase (fallback data lokal kalau belum terhubung). CRUD
          lengkap dan login admin masih TODO — lihat daftar di bawah.
        </p>
      </section>

      <p className="muted" style={{ marginTop: 16 }}>
        {pesan}
      </p>
      <p>
        Gejala: <strong>{gejalaTampil.length}</strong> | Penyakit/hama:{' '}
        <strong>{penyakitTampil.length}</strong>
      </p>

      <section className="section">
        <h2 className="section-title">Penyakit / Hama</h2>
        <ul className="data-list">
          {penyakitTampil.map((p) => (
            <li key={p.kode}>
              {p.kode} — {p.nama}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">Gejala (G01–G45)</h2>
        <ul className="data-list">
          {gejalaTampil.map((g) => (
            <li key={g.kode}>
              {g.kode} — {g.nama}
            </li>
          ))}
        </ul>
      </section>

      {/* TODO untuk pengembangan selanjutnya */}
      <section className="section">
        <h2 className="section-title">TODO — belum dibuat di kerangka ini</h2>
        <ul className="data-list">
          <li>Form tambah / edit / hapus gejala (CRUD gejala)</li>
          <li>Form tambah / edit / hapus penyakit + solusinya</li>
          <li>Form edit bobot MB / MD pada relasi penyakit–gejala</li>
          <li>
            Login admin (Supabase Auth) supaya hanya admin yang bisa mengubah
            data
          </li>
          <li>Riwayat konsultasi (simpan hasil diagnosis ke tabel riwayat)</li>
        </ul>
      </section>
    </div>
  );
}
