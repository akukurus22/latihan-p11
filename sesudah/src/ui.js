// ui.js — satu-satunya modul yang menyentuh DOM: menggambar daftar catatan dan membaca isian formulir.
const ambil = (id) => document.getElementById(id);

export const el = {
  form: ambil('form'),
  judul: ambil('judul'),
  mk: ambil('mk'),
  cari: ambil('cari'),
  info: ambil('info'),
  sematan: ambil('sematan'),
  semua: ambil('semua'),
};

function kartu(c, labelSemat) {
  return '<div class="kartu"><small>' + c.mk + '</small><h3>' + c.judul + '</h3>' +
    '<small>' + new Date(c.dibuat).toLocaleDateString('id-ID') + '</small>' +
    '<div class="aksi"><button data-aksi="semat" data-id="' + c.id + '">' + labelSemat + '</button>' +
    '<button data-aksi="hapus" data-id="' + c.id + '">Hapus</button></div></div>';
}

export function tampilkan(hasil) {
  const disemat = hasil.filter((c) => c.disematkan);
  el.sematan.innerHTML = disemat.length === 0
    ? '<p class="kosong">Belum ada catatan yang disematkan.</p>'
    : disemat.map((c) => kartu(c, 'Lepas')).join('');
  el.semua.innerHTML = hasil.length === 0
    ? '<p class="kosong">Tidak ada catatan.</p>'
    : hasil.map((c) => kartu(c, c.disematkan ? 'Lepas' : 'Sematkan')).join('');
  el.info.textContent = hasil.length + ' catatan, ' + disemat.length + ' disematkan';
}

export function bacaForm() {
  return { judul: el.judul.value.trim(), mk: el.mk.value };
}

export function kosongkanJudul() {
  el.judul.value = '';
}
