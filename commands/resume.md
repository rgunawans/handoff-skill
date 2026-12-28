---
description: Muat ulang konteks kerja dari HANDOFF.md dan cocokkan dengan status Git di awal sesi baru
---

Cek keberadaan `HANDOFF.md` di root proyek aktif. Jika tidak ada, beri tahu pengguna secara singkat dan berhenti.

Jika ada, baca `HANDOFF.md`, lalu jalankan `git branch --show-current`, `git status --short`, dan `git log -n 3 --oneline` untuk mencocokkan status kode aktual.

Fokus tambahan dari pengguna (jika ada):
$ARGUMENTS

Jangan modifikasi kode dulu. Berikan konfirmasi singkat (maksimal 5 baris) berisi branch aktif, status terakhir, ketidaksesuaian dengan Git (jika ada), dan rencana eksekusi langkah pertama di `Next Steps`, lalu tunggu persetujuan lanjut.