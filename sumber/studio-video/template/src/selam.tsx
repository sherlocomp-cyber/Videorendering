// Transisi "selam": lensa terbuka tepat dari bukti adegan sebelumnya, lembar lama ikut terdorong ke titik itu,
// sehingga adegan baru terasa sebagai hasil memeriksa bukti tadi.
const DARI = ['jam', 'peta', 'dokumen'];
export const pakaiSelam = (a: any, sebelum: any) =>
  !!sebelum && (a?.transisi === 'selam' || (!a?.transisi && DARI.includes(sebelum.jenis)));

// titik fokus adegan sumber dalam pecahan layar; "fokus": [x, y] pada adegan itu menimpa perkiraan
export const titikFokus = (s: any, W: number, H: number): [number, number] => {
  if (Array.isArray(s?.fokus)) return [s.fokus[0] * W, s.fokus[1] * H];
  const tegak = H > W * 1.2;
  if (s?.jenis === 'jam') return tegak ? [W * 0.5, H * 0.36] : [W * 0.19, H * 0.61];
  if (s?.jenis === 'peta') {
    const n = s.titik.length - 1, q = s.titik[n];
    const x = q.x ?? [0.2, 0.74, 0.26, 0.72][n], v = q.y ?? [0.86, 0.64, 0.4, 0.18][n];
    return [W * (0.5 + (x - 0.5) * (0.7 + 0.28 * v) * 0.82), H * ((tegak ? 0.29 : 0.33) + (tegak ? 0.34 : 0.36) * v)];
  }
  if (s?.jenis === 'dokumen') {
    const b = s.janggal[s.janggal.length - 1].baris;
    return [W * (tegak ? 0.34 : 0.42), H * ((tegak ? 0.35 : 0.43) + (b - 1) * (tegak ? 0.043 : 0.06))];
  }
  return [W * 0.5, H * 0.45];
};
