// ============================================================
// lib/data.js — DATA PAKAR (45 gejala, 9 penyakit/hama)
// ============================================================
// PENTING: daftar di bawah ini adalah rancangan dari riset
// (bukan salinan tabel satu jurnal). Urutan kode G01–G45 dan
// pengelompokan 6+5+6+5+5+4+4+5+5 = 45 JANGAN diubah.
//
// NILAI CF CONTOH: angka "mb" di bawah ini HANYA nilai contoh
// demonstrasi (gejala kunci 0,8–0,9, pendukung 0,6–0,7).
// WAJIB diganti dari hasil wawancara pakar (penyuluh pertanian /
// dosen agronomi) sebelum dipakai untuk sidang. Jangan mengarang
// angka lalu mengklaim itu dari pakar.
//
// Cara baca:
// - kode penyakit: P1–P7 = penyakit, H1–H2 = hama
// - gejala: { kode: 'G01', nama: '...', mb: 0.9 }
//   mb = Measure of Belief pakar, 0–1. Semakin besar, semakin
//   kuat gejala itu menunjuk ke penyakit tersebut.
// ============================================================

export const DISEASES = [
  {
    kode: 'P1',
    nama: 'Blas (Pyricularia)',
    deskripsi:
      'Penyakit jamur Pyricularia oryzae. Menyerang daun, pelepah, sampai leher malai.',
    solusi:
      'Gunakan varietas tahan blas, atur jarak tanam agar tidak terlalu lembap, kurangi pupuk nitrogen berlebih, dan ikuti anjuran fungisida dari penyuluh pertanian.',
    gejala: [
      { kode: 'G01', nama: 'bercak belah ketupat di daun', mb: 0.9 },
      { kode: 'G02', nama: 'bercak di pelepah', mb: 0.7 },
      { kode: 'G03', nama: 'leher malai patah/busuk', mb: 0.9 },
      { kode: 'G04', nama: 'gabah hampa', mb: 0.8 },
      { kode: 'G05', nama: 'bercak membesar saat lembap', mb: 0.6 },
      { kode: 'G06', nama: 'tanaman rebah', mb: 0.7 },
    ],
  },
  {
    kode: 'P2',
    nama: 'Hawar daun bakteri',
    deskripsi:
      'Penyakit bakteri Xanthomonas oryzae pv. oryzae. Daun menguning dari tepi dan layu.',
    solusi:
      'Gunakan benih sehat, perbaiki drainase, hindari pemupukan nitrogen berlebih, dan ikuti anjuran pengendalian dari penyuluh pertanian.',
    gejala: [
      { kode: 'G07', nama: 'daun menguning dari tepi', mb: 0.9 },
      { kode: 'G08', nama: 'garis kuning memanjang', mb: 0.8 },
      { kode: 'G09', nama: 'daun layu menggulung', mb: 0.7 },
      { kode: 'G10', nama: 'bercak basah', mb: 0.6 },
      { kode: 'G11', nama: 'serangan dari daun bawah ke atas', mb: 0.7 },
    ],
  },
  {
    kode: 'P3',
    nama: 'Hawar pelepah (Rhizoctonia)',
    deskripsi:
      'Penyakit jamur Rhizoctonia solani. Bercak pada pelepah, tanaman mudah rebah.',
    solusi:
      'Jaga kebersihan lahan, perbaiki drainase, atur jarak tanam, dan ikuti anjuran fungisida dari penyuluh pertanian.',
    gejala: [
      { kode: 'G12', nama: 'bercak oval di pelepah', mb: 0.9 },
      { kode: 'G13', nama: 'bercak berpusat abu-abu', mb: 0.8 },
      { kode: 'G14', nama: 'pelepah membusuk', mb: 0.8 },
      { kode: 'G15', nama: 'anakan berkurang', mb: 0.6 },
      { kode: 'G16', nama: 'tanaman mudah rebah', mb: 0.6 },
      { kode: 'G17', nama: 'miselium putih', mb: 0.7 },
    ],
  },
  {
    kode: 'P4',
    nama: 'Tungro',
    deskripsi:
      'Penyakit virus yang ditularkan oleh wereng hijau. Tanaman kerdil dan daun menguning oranye.',
    solusi:
      'Kendalikan wereng hijau sebagai vektor, gunakan varietas tahan, tanam serentak, dan cabut tanaman yang sudah terinfeksi berat.',
    gejala: [
      { kode: 'G18', nama: 'daun menguning oranye', mb: 0.9 },
      { kode: 'G19', nama: 'tanaman kerdil', mb: 0.8 },
      { kode: 'G20', nama: 'anakan sedikit', mb: 0.7 },
      { kode: 'G21', nama: 'malai kecil', mb: 0.7 },
      { kode: 'G22', nama: 'pertumbuhan terhambat merata', mb: 0.6 },
    ],
  },
  {
    kode: 'P5',
    nama: 'Bercak coklat',
    deskripsi:
      'Penyakit jamur Bipolaris oryzae. Bercak coklat kecil di daun dan gabah, sering terkait kekurangan kalium.',
    solusi:
      'Berikan pupuk kalium secara seimbang, gunakan benih sehat, dan ikuti anjuran pengendalian dari penyuluh pertanian.',
    gejala: [
      { kode: 'G23', nama: 'bercak coklat kecil di daun', mb: 0.9 },
      { kode: 'G24', nama: 'bercak di gabah', mb: 0.8 },
      { kode: 'G25', nama: 'daun mengering', mb: 0.7 },
      { kode: 'G26', nama: 'serangan saat kekurangan kalium', mb: 0.6 },
      { kode: 'G27', nama: 'bercak meluas', mb: 0.6 },
    ],
  },
  {
    kode: 'P6',
    nama: 'Bercak bergaris',
    deskripsi:
      'Penyakit bakteri Xanthomonas oryzae pv. oryzicola. Garis coklat sejajar tulang daun.',
    solusi:
      'Gunakan benih sehat, jaga sanitasi lahan, dan ikuti anjuran pengendalian dari penyuluh pertanian.',
    gejala: [
      { kode: 'G28', nama: 'garis coklat sejajar tulang daun', mb: 0.9 },
      { kode: 'G29', nama: 'daun sobek', mb: 0.7 },
      { kode: 'G30', nama: 'bercak di pelepah', mb: 0.6 },
      { kode: 'G31', nama: 'daun mengering dari ujung', mb: 0.7 },
    ],
  },
  {
    kode: 'P7',
    nama: 'Busuk batang / kerdil rumput',
    deskripsi:
      'Gangguan pada batang dan pertumbuhan. Batang membusuk di pangkal, anakan kerdil, malai tidak keluar.',
    solusi:
      'Jaga sanitasi dan drainase lahan, gunakan benih sehat, dan konsultasikan pengendalian ke penyuluh pertanian.',
    gejala: [
      { kode: 'G32', nama: 'batang membusuk di pangkal', mb: 0.9 },
      { kode: 'G33', nama: 'anakan kerdil berlebih', mb: 0.8 },
      { kode: 'G34', nama: 'daun sempit tegak', mb: 0.7 },
      { kode: 'G35', nama: 'malai tidak keluar', mb: 0.7 },
    ],
  },
  {
    kode: 'H1',
    nama: 'Wereng coklat',
    deskripsi:
      'Hama Nilaparvata lugens. Mengisap cairan batang, tanaman menguning melingkar (hopperburn).',
    solusi:
      'Pantau populasi di pangkal batang, dukung musuh alami, tanam serentak, dan gunakan insektisida hanya sesuai anjuran penyuluh bila populasi sudah tinggi.',
    gejala: [
      { kode: 'G36', nama: 'wereng terlihat di pangkal batang', mb: 0.9 },
      { kode: 'G37', nama: 'tanaman menguning melingkar (hopperburn)', mb: 0.9 },
      { kode: 'G38', nama: 'batang kering', mb: 0.7 },
      { kode: 'G39', nama: 'populasi meningkat cepat', mb: 0.7 },
      { kode: 'G40', nama: 'embun madu/semut', mb: 0.6 },
    ],
  },
  {
    kode: 'H2',
    nama: 'Penggerek batang',
    deskripsi:
      'Hama penggerek batang (Scirpophaga spp.). Larva menggerek batang, pucuk layu dan malai putih hampa.',
    solusi:
      'Jaga sanitasi jerami dan sisa tanaman, pantau telur penggerek, dan gunakan pengendalian sesuai anjuran penyuluh pertanian.',
    gejala: [
      { kode: 'G41', nama: 'lubang gerekan di batang', mb: 0.9 },
      { kode: 'G42', nama: 'pucuk layu/mati (sundep)', mb: 0.9 },
      { kode: 'G43', nama: 'malai putih hampa (beluk)', mb: 0.8 },
      { kode: 'G44', nama: 'larva di dalam batang', mb: 0.8 },
      { kode: 'G45', nama: 'anakan mati', mb: 0.6 },
    ],
  },
];

// Daftar datar semua gejala G01–G45, urut. Dipakai halaman
// konsultasi. Dibuat otomatis dari DISEASES
// supaya kodenya tidak bisa beda dengan data di atas.
export const GEJALA = DISEASES.flatMap((penyakit) =>
  penyakit.gejala.map((g) => ({ ...g, penyakit: penyakit.kode }))
);

// Tingkat keyakinan user saat menjawab checklist.
// Dipakai di halaman konsultasi: CF user dikali MB pakar.
export const TINGKAT_KEYAKINAN = [
  { label: 'Tidak Yakin', nilai: 0.2 },
  { label: 'Cukup Yakin', nilai: 0.5 },
  { label: 'Yakin', nilai: 0.8 },
  { label: 'Sangat Yakin', nilai: 1.0 },
];
