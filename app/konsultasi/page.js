// app/konsultasi/page.js — HALAMAN KONSULTASI
// 'use client' wajib karena halaman ini interaktif:
// checkbox, pilihan keyakinan, dan tombol diagnosis memakai
// state React (useState) yang hanya jalan di browser.
'use client';

import { useState } from 'react';
import { DISEASES, TINGKAT_KEYAKINAN } from '../../lib/data.js';
import { diagnose } from '../../lib/expert.js';

export default function Konsultasi() {
  // pilihan: { G01: 0.8, G03: 1.0, ... }
  // kunci = kode gejala, nilai = CF user dari tingkat keyakinan.
  const [pilihan, setPilihan] = useState({});
  // hasil: array ranking dari lib/expert.js, null sebelum diagnosis.
  const [hasil, setHasil] = useState(null);

  // Dipanggil saat user mencentang / melepas satu gejala.
  // Kalau dicentang, simpan CF user 0.8 (Yakin) sebagai awal.
  // Kalau dilepas, hapus dari pilihan.
  function toggleGejala(kode, dicentang) {
    setPilihan((sebelumnya) => {
      const salinan = { ...sebelumnya };
      if (dicentang) {
        salinan[kode] = 0.8; // nilai awal: Yakin
      } else {
        delete salinan[kode];
      }
      return salinan;
    });
    setHasil(null); // hasil lama dibersihkan kalau pilihan berubah
  }

  // Dipanggil saat user mengganti tingkat keyakinan satu gejala.
  function ubahKeyakinan(kode, nilai) {
    setPilihan((sebelumnya) => ({ ...sebelumnya, [kode]: Number(nilai) }));
    setHasil(null);
  }

  // Tombol "Jalankan Diagnosis": panggil mesin inferensi.
  // Logika diagnosis TIDAK diubah — tetap diagnose() dari lib/expert.js.
  function jalankanDiagnosis() {
    if (Object.keys(pilihan).length === 0) {
      alert('Pilih minimal 1 gejala dulu.');
      return;
    }
    setHasil(diagnose(pilihan));
  }

  const jumlahDipilih = Object.keys(pilihan).length;

  return (
    <div>
      <h1>Konsultasi</h1>
      <p className="muted">
        Centang gejala yang terlihat, lalu pilih seberapa yakin kamu.
        Setelah itu klik <strong>Jalankan Diagnosis</strong>. Hasilnya
        muncul di bawah tombol — scroll ke bawah setelah klik.
      </p>
      <p>
        Gejala dipilih: <strong>{jumlahDipilih} dari 45</strong>
      </p>

      {/* Daftar gejala dikelompokkan per penyakit, sesuai lib/data.js */}
      {DISEASES.map((penyakit) => (
        <section key={penyakit.kode} className="card section">
          <h2 className="card-title">
            {penyakit.kode} — {penyakit.nama}
          </h2>
          {penyakit.gejala.map((g) => (
            <div key={g.kode} className="gejala-row">
              <label>
                <input
                  type="checkbox"
                  checked={pilihan[g.kode] !== undefined}
                  onChange={(e) => toggleGejala(g.kode, e.target.checked)}
                />{' '}
                {g.kode} — {g.nama} (MB pakar contoh: {g.mb})
              </label>

              {/* Pilihan keyakinan hanya muncul kalau gejala dicentang */}
              {pilihan[g.kode] !== undefined && (
                <select
                  value={pilihan[g.kode]}
                  onChange={(e) => ubahKeyakinan(g.kode, e.target.value)}
                >
                  {TINGKAT_KEYAKINAN.map((t) => (
                    <option key={t.nilai} value={t.nilai}>
                      {t.label} ({t.nilai})
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}
        </section>
      ))}

      <div className="btn-row">
        <button onClick={jalankanDiagnosis} className="btn-action">
          Jalankan Diagnosis
        </button>
        <button
          className="btn-secondary"
          onClick={() => {
            setPilihan({});
            setHasil(null);
          }}
        >
          Reset
        </button>
      </div>

      {/* Hasil diagnosis: ranking 3 besar + jejak penalaran */}
      {hasil && (
        <section className="section">
          <h2>Hasil Diagnosis</h2>
          {hasil.length === 0 && <p>Tidak ada penyakit yang cocok.</p>}
          {hasil.map((r, i) => (
            <article key={r.kode} className="result-card">
              <h3>
                {i + 1}. {r.kode} — {r.nama} ({r.persen}%)
              </h3>
              <p>{r.deskripsi}</p>
              <p>
                <strong>Solusi:</strong> {r.solusi}
              </p>
              <p>
                <strong>Jejak penalaran (gejala yang cocok):</strong>
              </p>
              <ul>
                {r.gejalaCocok.map((g) => (
                  <li key={g.kode}>
                    {g.kode} — {g.nama} (CF user {g.cfUser} x MB {g.mb} ={' '}
                    {g.cfGejala.toFixed(3)})
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <p className="note">
            CF di atas masih memakai bobot contoh. Ganti dengan bobot hasil
            wawancara pakar sebelum dipakai untuk sidang.
          </p>
        </section>
      )}
    </div>
  );
}
