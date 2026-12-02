# Latihan P11 — Bedah Monolit: Catatan Kuliah jadi ES Modules

Praktikum Pemrograman Visual (TB033109) — Politeknik Elektronika Negeri Surabaya.

- `sebelum/` : monolit asli dari lampiran tugas (tidak diubah).
- `sesudah/` : hasil pemecahan menjadi ES Modules (`index.html` + `src/`), plus `uji/` (pemeriksa, tidak diubah).

Menjalankan (harus lewat server lokal):

    cd sesudah
    python -m http.server 5500
    # aplikasi : http://127.0.0.1:5500/
    # pemeriksa: http://127.0.0.1:5500/uji/uji-modul.html

## Catatan integritas
- `sebelum/` berisi monolit asli dari lampiran; `sesudah/uji/` disalin persis dan tidak diubah.
- Bantuan AI: pemecahan modul, skrip uji regresi, dan dokumen ini dikerjakan dengan bantuan Claude (Anthropic).
  Prompt: "selesaikan tugas saya yang ini dong, kerjakan dengan benar dan teliti" + berkas Tugas P11 sebagai lampiran.
- Dokumen lain: `INVENTARIS.md` (langkah 1) dan `MODULE_MAP_latihan.md`.
- Perbedaan kecil yang tidak terlihat pengguna: monolit menulis ke localStorage pada setiap `render()` (termasuk saat memuat halaman dan mengetik di kotak cari); versi modul hanya menulis saat data berubah.
