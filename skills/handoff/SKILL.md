---
name: handoff
description: >-
  Use this skill when the user invokes /handoff or asks to save current session
  context into HANDOFF.md before closing a chat or switching to another AI agent.
---

# Session Handoff

Jalankan langkah berikut secara berurutan tanpa mengubah kode sumber aplikasi dan tanpa melakukan git commit pada `HANDOFF.md`:

## Steps

1. Kumpulkan kondisi repositori aktual dengan perintah read-only:
   - `git branch --show-current`
   - `git status --short`
   - `git diff --stat`
   - `git log -n 3 --oneline`

2. Buat atau timpa file `HANDOFF.md` di root proyek aktif berdasarkan hasil cek Git dan konteks sesi ini. Tulis padat, faktual, maksimal 80-100 baris, dengan struktur berikut:

   # Session Handoff
   - **Updated:** <YYYY-MM-DD HH:mm>
   - **Source Agent:** Antigravity
   - **Branch:** `<nama-branch>`
   - **Last Commit:** `<hash singkat dan pesan commit terakhir>`

   ## 1. Tujuan Aktif
   <1-2 kalimat tentang fitur, bug, atau task yang sedang dikerjakan>

   ## 2. Sudah Selesai
   - `<path/file>` — <ringkasan perubahan>

   ## 3. Belum Selesai, Kendala & Pendekatan Gagal (Dead Ends)
   - <bagian yang masih menggantung atau perubahan uncommitted>
   - <error terakhir jika ada, beserta pendekatan yang sudah dicoba tapi gagal agar tidak diulang>

   ## 4. Keputusan Teknis Penting
   - <asumsi, perubahan skema/konfigurasi, atau batasan yang harus dipertahankan>

   ## 5. Status Build & Test
   - **Build:** <Lulus / Gagal / Belum dijalankan>
   - **Test:** <Lulus / Gagal / Belum dijalankan>
   - **Perintah Verifikasi:** `<perintah build/test yang dipakai>`

   ## 6. Next Steps
   1. <langkah pertama paling konkret untuk sesi berikutnya>
   2. <langkah kedua>
   3. <langkah ketiga>

3. Jangan sertakan potongan kode panjang, basa-basi, atau klaim yang belum diverifikasi.
4. Setelah tersimpan, berikan konfirmasi singkat satu baris bahwa `HANDOFF.md` siap dipakai lintas agen dan sesi aman ditutup.