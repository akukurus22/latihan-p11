// storage.js — satu-satunya modul yang membaca dan menulis localStorage.
const KUNCI = 'catatan-kuliah';

export function muat() {
  return JSON.parse(localStorage.getItem(KUNCI)) || [];
}

export function simpan(data) {
  localStorage.setItem(KUNCI, JSON.stringify(data));
}
