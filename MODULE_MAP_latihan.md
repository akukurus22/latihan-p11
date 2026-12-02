# Peta modul — sesudah/src

```
main.js ──► state.js ──► storage.js
   └──────► ui.js
```

| Modul | Tanggung jawab (satu kalimat) |
| --- | --- |
| `main.js` | Titik masuk yang merangkai state dan ui, memasang event, dan memegang konfirmasi hapus. |
| `state.js` | Satu-satunya pemilik data catatan dan aturannya (`semua`, `tambah`, `alihSemat`, `hapus`, `cari`), tanpa DOM. |
| `storage.js` | Satu-satunya modul yang membaca dan menulis localStorage (`muat`, `simpan`). |
| `ui.js` | Satu-satunya modul yang menyentuh DOM: menggambar daftar dan membaca isian formulir. |
