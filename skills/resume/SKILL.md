---
name: resume
description: >-
  Use this skill when the user invokes /resume or asks to restore previous
  session context from HANDOFF.md and reconcile it with the current Git state.
---

# Session Resume

Jalankan langkah berikut untuk melanjutkan pekerjaan dari sesi sebelumnya:

## Steps

1. Cek apakah file `HANDOFF.md` ada di root proyek aktif. Jika tidak ada, sampaikan secara singkat bahwa file tidak ditemukan dan berhenti.
2. Baca seluruh isi `HANDOFF.md`, lalu verifikasi kondisi repositori aktual dengan menjalankan:
   - `git branch --show-current`
   - `git status --short`
   - `git log -n 3 --oneline`
3. Jangan ubah file atau jalankan perintah tulis apa pun terlebih dahulu.
4. Sampaikan ringkasan maksimal 5 baris berisi: branch aktif, status terakhir, selisih/konflik antara `HANDOFF.md` dan kondisi Git (jika ada), serta konfirmasi siap mengeksekusi **Langkah 1** pada bagian `Next Steps`. Tunggu persetujuan pengguna sebelum mulai mengedit kode.