export const UKURAN: Record<string, [number, number]> = {
  '9:16': [1080, 1920], '16:9': [1920, 1080], '1:1': [1080, 1080], '4:5': [1080, 1350],
};
// ATURAN FONT: tidak ada font kaligrafi/script/tulisan tangan/antik/mesin tik bertekstur. Hanya huruf bersih berstruktur tegas.
// judul : huruf judul utama. Noto Serif 800 (berkait tegas, kontras tebal-tipis rendah) atau Montserrat/Bebas Neue/Cairo,
//         supaya tetap terbaca di layar HP kecil. Arab memakai Cairo (sans bersih), bukan naskh/kaligrafi.
// label : Roboto Mono 700 (monospace bersih) khusus label pendek/stempel (1-4 kata), tidak untuk kalimat.
// tulis : label bidang `kaligrafi` (nama bidang lama dipertahankan agar proyek lama tetap jalan) di bawah watermark;
//         tampil TEGAK (bukan miring/script) dengan Noto Serif 800.
// bobot : ketebalan judul yang BENAR-BENAR ada pada fontnya (huruf 400-saja jangan dipaksa 800: hasilnya "tebal palsu" yang buram).
export type Tema = {latar: string; latar2: string; teks: string; aksen: string; judul: string; isi: string; motif?: string; label?: string; tulis?: string; bobot?: number};
const M = 'Montserrat, Cairo, sans-serif';
export const SERIF = '"Noto Serif", Cairo, Georgia, serif';
export const MESIN = '"Roboto Mono", "Courier New", Cairo, monospace';
const B = {judul: SERIF, label: MESIN, tulis: SERIF, bobot: 800, isi: M};
export const TEMA: Record<string, Tema> = {
  // keluarga brand SHERLOCOMP (emas + kertas), dirotasi agar tidak monoton
  kasus: {latar: '#f0ede6', latar2: '#cfcac0', teks: '#1c1a17', aksen: '#a87b14', motif: 'bukti', ...B},
  malam: {latar: '#232a35', latar2: '#0d1016', teks: '#f3efe4', aksen: '#e2b13c', motif: 'kota', ...B},
  cetakbiru: {latar: '#173a5e', latar2: '#0c213a', teks: '#f4f1e8', aksen: '#f0c050', motif: 'kisi', ...B},
  sandi: {latar: '#17241f', latar2: '#0a100e', teks: '#eef3e6', aksen: '#d9b24a', motif: 'biner', ...B},
  london: {latar: '#3a4250', latar2: '#141821', teks: '#f3efe4', aksen: '#e8b84a', motif: 'london', ...B},
  hujan: {latar: '#2b3a45', latar2: '#0e151b', teks: '#eef2f2', aksen: '#e2b13c', motif: 'hujan', ...B},
  meja: {latar: '#5a3b26', latar2: '#261710', teks: '#f6ecd6', aksen: '#e4b44c', motif: 'meja', ...B},
  siang: {latar: '#d7ecfa', latar2: '#fff4d6', teks: '#1f2a37', aksen: '#c0731a', motif: 'siang', ...B},
  pastel: {latar: '#fff1e0', latar2: '#e3f3ec', teks: '#2b2433', aksen: '#d1603d', motif: 'pastel', ...B},
  detektif: {latar: '#f0ede6', latar2: '#cfcac0', teks: '#1c1a17', aksen: '#a87b14', ...B},
  gelap: {latar: '#101217', latar2: '#232838', teks: '#f5f5f5', aksen: '#ffd23f', judul: '"Bebas Neue", Cairo, sans-serif', isi: M, label: MESIN, tulis: SERIF, bobot: 400},
  cerah: {latar: '#fff7e6', latar2: '#ffd9a0', teks: '#23180d', aksen: '#e8590c', judul: M, isi: M, label: MESIN, tulis: SERIF, bobot: 800},
  neon: {latar: '#0a0620', latar2: '#2a0f4a', teks: '#ffffff', aksen: '#2ee6d6', judul: '"Bebas Neue", Cairo, sans-serif', isi: M, label: MESIN, tulis: SERIF, bobot: 400},
  islami: {latar: '#0f3d33', latar2: '#175c4b', teks: '#fbf6e9', aksen: '#e3b341', judul: 'Cairo, sans-serif', isi: M, label: MESIN, tulis: SERIF, bobot: 700},
  minimal: {latar: '#ffffff', latar2: '#eeeeee', teks: '#111111', aksen: '#2563eb', judul: M, isi: M, label: MESIN, tulis: SERIF, bobot: 800},
};
