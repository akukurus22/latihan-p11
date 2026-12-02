# Inventaris tanggung jawab — sebelum/app.js (75 baris)

| Rentang baris | Isi blok | Kelompok | Modul tujuan |
| --- | --- | --- | --- |
| 1–3 | Komentar pembuka | — (dokumentasi) | dibuang, diganti komentar tiap modul |
| 5 | `var catatan = JSON.parse(localStorage.getItem(...)) \|\| []` | penyimpanan (baca) + data/state (nilai awal) | `storage.js` (`muat`) dan `state.js` |
| 6 | `var kataCari = ''` | data/state (status pencarian di layar) | `main.js` (`let kataCari`, tidak global) |
| 9–13 | Ambil elemen DOM dan kosongkan daftar | tampilan | `ui.js` (`el`, `tampilkan`) |
| 14–19 | Menyaring catatan berdasarkan `kataCari` | data/state (aturan) | `state.js` (`cari`) |
| 20–36 | Loop kartu, hitung `jumlahSemat`, susun HTML kartu | tampilan | `ui.js` (`kartu`, `tampilkan`) |
| 37–39 | Teks kosong dan teks `#info` | tampilan | `ui.js` (`tampilkan`) |
| 40 | `localStorage.setItem` di dalam `render()` | penyimpanan | `storage.js` (`simpan`), dipanggil `state.js` |
| 43–48 | `sematkan(id)`: membalik `disematkan` lalu `render()` | data/state (aturan) + pemicu tampilan | `state.js` (`alihSemat`), `main.js` |
| 50–58 | `hapus(id)`: `confirm`, menyaring array, `render()` | event (konfirmasi) + data/state (aturan) | `main.js` (konfirmasi), `state.js` (`hapus`) |
| 60–68 | Event `submit`: validasi, `push`, kosongkan input | event + data/state + tampilan | `main.js`, `state.js` (`tambah`), `ui.js` (`bacaForm`, `kosongkanJudul`) |
| 70–73 | Event `input` kotak cari | event | `main.js` |
| 75 | `render()` pertama | event (pemicu awal) | `main.js` (`segarkan()`) |
| 28–29, 34–35 | Atribut `onclick` di HTML kartu | event (T3) | `main.js` (delegasi klik, `data-aksi`) |

Tanda yang ditemukan: T1 `render()` memegang 5 tanggung jawab (ambil elemen, menyaring, menyusun HTML, menghitung, menyimpan); T2 `catatan` dan `kataCari` global; T3 `onclick` memanggil fungsi global; T4 `localStorage` dan `innerHTML` bercampur dalam satu fungsi.
Dicatat untuk P12 (tidak diperbaiki di sini): markup kartu ganda, penyimpanan tanpa penanganan kesalahan, teks pengguna disisipkan sebagai HTML.
