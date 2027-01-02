// Sutradara otomatis: memilih lingkungan dan transisi dari isi adegan. Murni (tanpa React) agar bisa diuji.
export const LATAR = ['kantor', 'bukti', 'digital', 'nyata', 'malam'] as const;
export const TRANSISI = ['selam', 'biasa', 'sapu', 'balik', 'dorong', 'tarik', 'geser', 'fokus', 'cahaya'] as const;
export type NamaLatar = (typeof LATAR)[number];
export type NamaTransisi = Exclude<(typeof TRANSISI)[number], 'biasa'>;

const DIGITAL = ['grafik', 'angka', 'laptop', 'tombol', 'ponsel', 'sinyal', 'pindai', 'sandi'];
const BUKTI = ['peta', 'dokumen', 'papan', 'jaringan', 'berkas', 'tersangka', 'deduksi', 'jejak'];
const NYATA = ['produk', 'gejala', 'kriteria', 'cocok', 'jujur', 'ajakan', 'gambar'];

// prioritas: adegan.latar > proyek.latar > jenis adegan > mode > kantor
export const latarUntuk = (a: any, proyek: any = {}): NamaLatar => {
  const tulis = a?.latar ?? proyek.latar;
  if ((LATAR as readonly string[]).includes(tulis)) return tulis;
  if (DIGITAL.includes(a?.jenis)) return 'digital';
  if (BUKTI.includes(a?.jenis)) return 'bukti';
  if (NYATA.includes(a?.jenis)) return 'nyata';
  if (a?.jenis === 'pembuka') return 'malam';
  if (proyek.mode === 'tutorial') return 'digital';
  if (proyek.mode === 'promosi') return 'nyata';
  return 'kantor';
};

// transisi masuk ke adegan i, menurut hubungan dengan adegan sebelumnya
export const transisiUntuk = (ad: any[], i: number): NamaTransisi => {
  const a = ad[i] ?? {}, s = ad[i - 1];
  if (a.transisi && a.transisi !== 'biasa') return a.transisi;
  const lama = i % 2 ? 'sapu' : 'balik';
  if (a.transisi === 'biasa' || !s) return lama;
  const benda = a.benda || a.ilustrasi;
  if (benda && benda === (s.benda || s.ilustrasi)) return 'fokus'; // sambungan objek: benda yang sama terbawa
  if (['jam', 'peta', 'dokumen'].includes(s.jenis)) return 'selam';
  if (a.jenis === 'penutup' || a.jenis === 'ajakan') return 'tarik';
  if (a.jenis === 'kutipan') return 'fokus';
  if (a.cap) return 'cahaya';
  if (DIGITAL.includes(a.jenis) || a.jenis === 'dokumen') return 'dorong';
  if (a.jenis === 'banding' || a.jenis === 'lini' || a.jenis === 'langkah') return 'geser';
  // sisanya bergiliran, tidak pernah sama dengan transisi sebelumnya
  const giliran: NamaTransisi[] = ['sapu', 'dorong', 'balik', 'geser', 'fokus'];
  const tadi = transisiUntuk(ad, i - 1);
  const k = (i - 1) % giliran.length;
  return giliran[k] === tadi ? giliran[(k + 1) % giliran.length] : giliran[k];
};

// Sudut ruang detektif per adegan. adegan.stasiun menimpa pilihan otomatis.
export const STASIUN = ['wide', 'meja', 'papan', 'jendela'] as const;
export type Stasiun = (typeof STASIUN)[number];
// hasil disimpan per daftar adegan: tanpa ini rekursinya berlipat ganda dan render makin lambat
const ingat = new WeakMap<any[], Stasiun[]>();
export const stasiunUntuk = (ad: any[], i: number): Stasiun => {
  let c = ingat.get(ad);
  if (!c) { c = []; ingat.set(ad, c); }
  return c[i] ?? (c[i] = hitungStasiun(ad, i));
};
const hitungStasiun = (ad: any[], i: number): Stasiun => {
  const a = ad[i] ?? {};
  if ((STASIUN as readonly string[]).includes(a.stasiun)) return a.stasiun;
  if (i === 0) return 'meja';
  // penutup = laporan akhir di meja, diberi cap; jendela hanya bila diminta lewat "stasiun"
  if (i === ad.length - 1 || a.jenis === 'penutup' || a.jenis === 'ajakan') return 'meja';
  const pilih: Stasiun = BUKTI.includes(a.jenis) ? 'papan' : 'meja';
  // tiga adegan beruntun di sudut yang sama terasa diam: ganti sudut
  if (i > 2 && stasiunUntuk(ad, i - 1) === pilih && stasiunUntuk(ad, i - 2) === pilih) return pilih === 'meja' ? 'papan' : 'meja';
  return pilih;
};
