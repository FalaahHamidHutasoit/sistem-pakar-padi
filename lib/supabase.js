// ============================================================
// lib/supabase.js — KONEKSI KE SUPABASE
// ============================================================
// Pola yang sama dengan proyek Style12 / Zahwa:
// - baca URL + Publishable key dari .env.local
// - PUBLISHABLE_KEY diutamakan, ANON_KEY sebagai cadangan
// - plain JS, bukan TypeScript
//
// JANGAN tulis kunci asli di file ini. Isi di .env.local saja.
// File .env.local sudah masuk .gitignore, jadi tidak ke-push.
// ============================================================

import { createClient } from '@supabase/supabase-js';

// Langkah 1: baca URL project Supabase dari environment.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

// Langkah 2: baca Publishable key, kalau tidak ada pakai Anon key.
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Langkah 3: kalau salah satu kosong, jangan crash.
// supabase jadi null, dan halaman akan menampilkan pesan
// "belum terhubung" + data lokal sebagai contoh.
export const supabase =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : null;

// Cek cepat di console saat development, biar ketahuan kalau
// .env.local belum diisi. Hapus baris ini kalau sudah tidak perlu.
if (!supabase) {
  console.warn(
    'Supabase belum terhubung: isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY di .env.local'
  );
}
