// ============================================================
// lib/expert.js — MESIN INFERENSI: Forward Chaining + CF
// ============================================================
// Cara kerja, langkah demi langkah:
// 1. User memilih gejala di halaman konsultasi, beserta tingkat
//    keyakinannya (Tidak Yakin 0.2 / Cukup 0.5 / Yakin 0.8 /
//    Sangat Yakin 1.0). Itu disebut CF user.
// 2. Forward Chaining: sistem mulai dari FAKTA (gejala yang
//    dipilih user), lalu mencocokkan rule IF gejala THEN penyakit.
//    Rule menyala mulai dari 1 gejala terpilih — tidak harus
//    semua gejala penyakit itu terpenuhi.
// 3. Untuk tiap gejala yang cocok, hitung CF gejala:
//        CF gejala = CF user x MB pakar
//    MB pakar ada di lib/data.js (NILAI CONTOH, wajib diganti
//    dari wawancara pakar).
// 4. Gabungkan semua CF gejala dalam satu penyakit dengan rumus
//    standar Certainty Factor:
//        CF gabung = CF1 + CF2 x (1 - CF1)
//    Rumus ini dipakai berulang untuk gejala ke-3, ke-4, dst.
// 5. Urutkan semua penyakit dari CF terbesar, kembalikan 3 besar
//    beserta jejak penalarannya (gejala apa saja yang cocok).
// ============================================================

import { DISEASES } from './data.js';

// Rumus combine CF standar untuk dua nilai CF positif.
// Contoh: CF1=0,72, CF2=0,56 -> 0,72 + 0,56 x (1 - 0,72) = 0,877.
export function combineCF(cf1, cf2) {
  return cf1 + cf2 * (1 - cf1);
}

// Fungsi utama diagnosis.
// Input "pilihan": object { kodeGejala: cfUser }
//   Contoh: { G01: 0.8, G03: 1.0, G36: 0.5 }
//   - kunci = kode gejala G01–G45
//   - nilai = CF user dari tingkat keyakinan yang dipilih
// Output: array ranking, maksimal 3 besar, tiap item berisi:
//   { kode, nama, cf, persen, gejalaCocok, deskripsi, solusi }
export function diagnose(pilihan) {
  // Langkah 1: untuk tiap penyakit, cari gejala yang dipilih user.
  const hasil = DISEASES.map((penyakit) => {
    // Hanya gejala penyakit ini yang ada di pilihan user.
    const gejalaCocok = penyakit.gejala
      .filter((g) => pilihan[g.kode] !== undefined)
      .map((g) => {
        // Langkah 2: CF gejala = CF user x MB pakar.
        const cfUser = pilihan[g.kode];
        const cfGejala = cfUser * g.mb;
        return { ...g, cfUser, cfGejala };
      });

    // Langkah 3: kalau tidak ada gejala yang cocok, CF = 0.
    // Rule penyakit ini tidak menyala.
    if (gejalaCocok.length === 0) {
      return {
        kode: penyakit.kode,
        nama: penyakit.nama,
        deskripsi: penyakit.deskripsi,
        solusi: penyakit.solusi,
        cf: 0,
        persen: 0,
        gejalaCocok: [],
      };
    }

    // Langkah 4: gabungkan CF semua gejala yang cocok,
    // satu per satu, dengan rumus combineCF.
    let cfGabung = gejalaCocok[0].cfGejala;
    for (let i = 1; i < gejalaCocok.length; i++) {
      cfGabung = combineCF(cfGabung, gejalaCocok[i].cfGejala);
    }

    return {
      kode: penyakit.kode,
      nama: penyakit.nama,
      deskripsi: penyakit.deskripsi,
      solusi: penyakit.solusi,
      cf: cfGabung,
      // persen dibulatkan 1 angka di belakang koma, contoh 98,5
      persen: Math.round(cfGabung * 1000) / 10,
      gejalaCocok,
    };
  });

  // Langkah 5: urutkan dari CF terbesar, buang yang CF-nya 0,
  // ambil 3 besar saja.
  return hasil
    .filter((r) => r.cf > 0)
    .sort((a, b) => b.cf - a.cf)
    .slice(0, 3);
}
