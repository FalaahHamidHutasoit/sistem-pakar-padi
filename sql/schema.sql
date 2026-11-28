-- ============================================================
-- sql/schema.sql — STRUKTUR TABEL SUPABASE
-- ============================================================
-- Cara pakai: buka Supabase Dashboard > SQL Editor > New query,
-- copy-paste seluruh file ini, lalu klik Run.
-- Jalankan file ini DULU, baru sql/seed.sql.
--
-- Catatan RLS (Row Level Security):
-- Kerangka ini sengaja TIDAK mengaktifkan RLS yang rumit, supaya
-- pemula bisa langsung membaca data. Untuk tugas akhir / sidang,
-- AKTIFKAN RLS nanti dan buat policy read-only untuk tabel gejala
-- dan penyakit, serta batasi tulis hanya untuk admin. Contoh:
--   alter table gejala enable row level security;
--   create policy "baca gejala" on gejala for select using (true);
-- ============================================================

-- Tabel 1: gejala (45 baris: G01–G45)
create table if not exists gejala (
  kode text primary key,
  nama text not null
);

-- Tabel 2: penyakit (9 baris: P1–P7 penyakit, H1–H2 hama)
create table if not exists penyakit (
  kode text primary key,
  nama text not null,
  deskripsi text,
  solusi text
);

-- Tabel 3: relasi penyakit–gejala + bobot pakar
-- mb = Measure of Belief (0–1), md = Measure of Disbelief (0–1).
-- Di kerangka ini md diisi 0. Kalau pakar memberi nilai MD,
-- isi kolom md dengan nilai itu dan hitung CF = MB - MD.
create table if not exists penyakit_gejala (
  kode_penyakit text not null references penyakit (kode),
  kode_gejala text not null references gejala (kode),
  mb numeric not null,
  md numeric not null default 0,
  primary key (kode_penyakit, kode_gejala)
);
