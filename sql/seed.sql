-- ============================================================
-- sql/seed.sql — ISI DATA AWAL (45 gejala + 9 penyakit)
-- ============================================================
-- Cara pakai: setelah sql/schema.sql berhasil, jalankan file ini
-- di Supabase SQL Editor dengan cara yang sama.
--
-- NILAI MB CONTOH: angka mb di bawah ini SAMA PERSIS dengan
-- lib/data.js. Ini HANYA nilai contoh demonstrasi (kunci 0,8–0,9,
-- pendukung 0,6–0,7). WAJIB diganti dari hasil wawancara pakar.
-- md diisi 0 untuk semua baris di kerangka ini.
-- ============================================================

-- 1) 45 gejala (G01–G45)
insert into gejala (kode, nama) values
('G01', 'bercak belah ketupat di daun'),
('G02', 'bercak di pelepah'),
('G03', 'leher malai patah/busuk'),
('G04', 'gabah hampa'),
('G05', 'bercak membesar saat lembap'),
('G06', 'tanaman rebah'),
('G07', 'daun menguning dari tepi'),
('G08', 'garis kuning memanjang'),
('G09', 'daun layu menggulung'),
('G10', 'bercak basah'),
('G11', 'serangan dari daun bawah ke atas'),
('G12', 'bercak oval di pelepah'),
('G13', 'bercak berpusat abu-abu'),
('G14', 'pelepah membusuk'),
('G15', 'anakan berkurang'),
('G16', 'tanaman mudah rebah'),
('G17', 'miselium putih'),
('G18', 'daun menguning oranye'),
('G19', 'tanaman kerdil'),
('G20', 'anakan sedikit'),
('G21', 'malai kecil'),
('G22', 'pertumbuhan terhambat merata'),
('G23', 'bercak coklat kecil di daun'),
('G24', 'bercak di gabah'),
('G25', 'daun mengering'),
('G26', 'serangan saat kekurangan kalium'),
('G27', 'bercak meluas'),
('G28', 'garis coklat sejajar tulang daun'),
('G29', 'daun sobek'),
('G30', 'bercak di pelepah'),
('G31', 'daun mengering dari ujung'),
('G32', 'batang membusuk di pangkal'),
('G33', 'anakan kerdil berlebih'),
('G34', 'daun sempit tegak'),
('G35', 'malai tidak keluar'),
('G36', 'wereng terlihat di pangkal batang'),
('G37', 'tanaman menguning melingkar (hopperburn)'),
('G38', 'batang kering'),
('G39', 'populasi meningkat cepat'),
('G40', 'embun madu/semut'),
('G41', 'lubang gerekan di batang'),
('G42', 'pucuk layu/mati (sundep)'),
('G43', 'malai putih hampa (beluk)'),
('G44', 'larva di dalam batang'),
('G45', 'anakan mati')
on conflict (kode) do nothing;

-- 2) 9 penyakit / hama
insert into penyakit (kode, nama, deskripsi, solusi) values
('P1', 'Blas (Pyricularia)', 'Penyakit jamur Pyricularia oryzae. Menyerang daun, pelepah, sampai leher malai.', 'Gunakan varietas tahan blas, atur jarak tanam agar tidak terlalu lembap, kurangi pupuk nitrogen berlebih, dan ikuti anjuran fungisida dari penyuluh pertanian.'),
('P2', 'Hawar daun bakteri', 'Penyakit bakteri Xanthomonas oryzae pv. oryzae. Daun menguning dari tepi dan layu.', 'Gunakan benih sehat, perbaiki drainase, hindari pemupukan nitrogen berlebih, dan ikuti anjuran pengendalian dari penyuluh pertanian.'),
('P3', 'Hawar pelepah (Rhizoctonia)', 'Penyakit jamur Rhizoctonia solani. Bercak pada pelepah, tanaman mudah rebah.', 'Jaga kebersihan lahan, perbaiki drainase, atur jarak tanam, dan ikuti anjuran fungisida dari penyuluh pertanian.'),
('P4', 'Tungro', 'Penyakit virus yang ditularkan oleh wereng hijau. Tanaman kerdil dan daun menguning oranye.', 'Kendalikan wereng hijau sebagai vektor, gunakan varietas tahan, tanam serentak, dan cabut tanaman yang sudah terinfeksi berat.'),
('P5', 'Bercak coklat', 'Penyakit jamur Bipolaris oryzae. Bercak coklat kecil di daun dan gabah, sering terkait kekurangan kalium.', 'Berikan pupuk kalium secara seimbang, gunakan benih sehat, dan ikuti anjuran pengendalian dari penyuluh pertanian.'),
('P6', 'Bercak bergaris', 'Penyakit bakteri Xanthomonas oryzae pv. oryzicola. Garis coklat sejajar tulang daun.', 'Gunakan benih sehat, jaga sanitasi lahan, dan ikuti anjuran pengendalian dari penyuluh pertanian.'),
('P7', 'Busuk batang / kerdil rumput', 'Gangguan pada batang dan pertumbuhan. Batang membusuk di pangkal, anakan kerdil, malai tidak keluar.', 'Jaga sanitasi dan drainase lahan, gunakan benih sehat, dan konsultasikan pengendalian ke penyuluh pertanian.'),
('H1', 'Wereng coklat', 'Hama Nilaparvata lugens. Mengisap cairan batang, tanaman menguning melingkar (hopperburn).', 'Pantau populasi di pangkal batang, dukung musuh alami, tanam serentak, dan gunakan insektisida hanya sesuai anjuran penyuluh bila populasi sudah tinggi.'),
('H2', 'Penggerek batang', 'Hama penggerek batang (Scirpophaga spp.). Larva menggerek batang, pucuk layu dan malai putih hampa.', 'Jaga sanitasi jerami dan sisa tanaman, pantau telur penggerek, dan gunakan pengendalian sesuai anjuran penyuluh pertanian.')
on conflict (kode) do nothing;

-- 3) Relasi penyakit–gejala + MB contoh (45 baris, sama dengan lib/data.js)
insert into penyakit_gejala (kode_penyakit, kode_gejala, mb, md) values
-- P1 Blas (6)
('P1', 'G01', 0.9, 0),
('P1', 'G02', 0.7, 0),
('P1', 'G03', 0.9, 0),
('P1', 'G04', 0.8, 0),
('P1', 'G05', 0.6, 0),
('P1', 'G06', 0.7, 0),
-- P2 Hawar daun bakteri (5)
('P2', 'G07', 0.9, 0),
('P2', 'G08', 0.8, 0),
('P2', 'G09', 0.7, 0),
('P2', 'G10', 0.6, 0),
('P2', 'G11', 0.7, 0),
-- P3 Hawar pelepah (6)
('P3', 'G12', 0.9, 0),
('P3', 'G13', 0.8, 0),
('P3', 'G14', 0.8, 0),
('P3', 'G15', 0.6, 0),
('P3', 'G16', 0.6, 0),
('P3', 'G17', 0.7, 0),
-- P4 Tungro (5)
('P4', 'G18', 0.9, 0),
('P4', 'G19', 0.8, 0),
('P4', 'G20', 0.7, 0),
('P4', 'G21', 0.7, 0),
('P4', 'G22', 0.6, 0),
-- P5 Bercak coklat (5)
('P5', 'G23', 0.9, 0),
('P5', 'G24', 0.8, 0),
('P5', 'G25', 0.7, 0),
('P5', 'G26', 0.6, 0),
('P5', 'G27', 0.6, 0),
-- P6 Bercak bergaris (4)
('P6', 'G28', 0.9, 0),
('P6', 'G29', 0.7, 0),
('P6', 'G30', 0.6, 0),
('P6', 'G31', 0.7, 0),
-- P7 Busuk batang / kerdil rumput (4)
('P7', 'G32', 0.9, 0),
('P7', 'G33', 0.8, 0),
('P7', 'G34', 0.7, 0),
('P7', 'G35', 0.7, 0),
-- H1 Wereng coklat (5)
('H1', 'G36', 0.9, 0),
('H1', 'G37', 0.9, 0),
('H1', 'G38', 0.7, 0),
('H1', 'G39', 0.7, 0),
('H1', 'G40', 0.6, 0),
-- H2 Penggerek batang (5)
('H2', 'G41', 0.9, 0),
('H2', 'G42', 0.9, 0),
('H2', 'G43', 0.8, 0),
('H2', 'G44', 0.8, 0),
('H2', 'G45', 0.6, 0)
on conflict (kode_penyakit, kode_gejala) do nothing;
