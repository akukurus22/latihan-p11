// main.js — titik masuk: merangkai state dan ui, memasang event, dan memegang konfirmasi pengguna.
import * as state from './state.js';
import { el, tampilkan, bacaForm, kosongkanJudul } from './ui.js';

let kataCari = '';

function segarkan() {
  tampilkan(state.cari(kataCari));
}

function tanganiKlik(e) {
  const tombol = e.target.closest('button[data-aksi]');
  if (!tombol) return;
  const id = Number(tombol.dataset.id);
  if (tombol.dataset.aksi === 'semat') {
    state.alihSemat(id);
  } else if (tombol.dataset.aksi === 'hapus') {
    if (!confirm('Hapus catatan ini?')) return;
    state.hapus(id);
  }
  segarkan();
}

el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { judul, mk } = bacaForm();
  if (judul === '') return;
  state.tambah(judul, mk);
  kosongkanJudul();
  segarkan();
});

el.cari.addEventListener('input', (e) => {
  kataCari = e.target.value;
  segarkan();
});

el.sematan.addEventListener('click', tanganiKlik);
el.semua.addEventListener('click', tanganiKlik);

segarkan();
