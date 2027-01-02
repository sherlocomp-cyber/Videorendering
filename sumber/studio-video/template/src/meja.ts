// Kertas kasus: lembar nyata di meja dan papan 3D. Satu hitungan dipakai untuk kamera Three.js
// DAN untuk menempelkan teks HTML ke lembar itu (matrix3d), jadi teks tidak pernah melayang.
import {Easing, interpolate} from 'remotion';
import {tata} from './tata';
import {stasiunUntuk, Stasiun} from './pilihVisual';

export type V = [number, number, number];
export type Pose = {pos: V; lihat: V; up: V};
export type Slot = {id: string; papan: boolean; c: V; n: V; atas: V; kanan: V; w: number; h: number};

const tambah = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const titik = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const silang = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const satuan = (a: V): V => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const campur = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
// putar vektor v sekeliling sumbu satuan k (Rodrigues)
const putar = (v: V, k: V, s: number): V => tambah(tambah([v[0] * Math.cos(s), v[1] * Math.cos(s), v[2] * Math.cos(s)], silang(k, v), Math.sin(s)), k, titik(k, v) * (1 - Math.cos(s)));
const jepit = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const PINDAH = 32;
export const fov = (W: number, H: number) => (W > H ? 42 : 55);
const fokus = (W: number, H: number) => H / 2 / Math.tan((fov(W, H) * Math.PI) / 360);

// posisi lembar di layar saat kamera sudah sampai
export const kertasLayar = (W: number, H: number) => {
  const t = tata(W, H, false, false).isi;
  return {x: t.x, y: t.y - 30, w: t.w, h: t.h + 50};
};

// dua lembar di meja, tiga di papan kasus; ukuran mengikuti rasio video
export const daftarSlot = (W: number, H: number): Slot[] => {
  const t = kertasLayar(W, H), asp = t.h / t.w;
  const wm = Math.min(0.84, 1.06 / asp), wp = Math.min(0.68, 1.82 / asp);
  // tiap lembar diletakkan sedikit miring, seperti ditaruh tangan
  const meja = [-0.45, 0.45].map((x, k): Slot => { const s = k ? -0.022 : 0.026, n: V = [0, 1, 0]; return {id: `meja${k}`, papan: false, c: [x, 0.914, 0.15], n, atas: putar([0, 0, -1], n, s), kanan: putar([1, 0, 0], n, s), w: wm, h: wm * asp}; });
  const papan = [-0.75, 0, 0.75].map((x, k): Slot => { const s = [0.022, -0.016, 0.02][k], n: V = [1, 0, 0]; return {id: `papan${k}`, papan: true, c: [-3.492, 2.2, -1 - x], n, atas: putar([0, 1, 0], n, s), kanan: putar([0, 0, -1], n, s), w: wp, h: wp * asp}; });
  return [...meja, ...papan];
};

export const berkertas = (a: any) => !!a && !['gambar'].includes(a.jenis);

// lembar yang dipakai adegan i; adegan berurutan selalu pindah ke lembar berikutnya
// disimpan: ruang 3D menanyakan semua adegan sebelumnya di setiap frame
const ingatSlot = new WeakMap<any[], Map<string, Slot | null>>();
export const slotAdegan = (ad: any[], i: number, W: number, H: number): Slot | null => {
  let m = ingatSlot.get(ad);
  if (!m) { m = new Map(); ingatSlot.set(ad, m); }
  const kunci = `${i} ${W} ${H}`;
  if (!m.has(kunci)) m.set(kunci, hitungSlot(ad, i, W, H));
  return m.get(kunci)!;
};
const hitungSlot = (ad: any[], i: number, W: number, H: number): Slot | null => {
  const s = stasiunUntuk(ad, i);
  if (!berkertas(ad[i]) || (s !== 'meja' && s !== 'papan')) return null;
  let k = 0;
  for (let j = 0; j < i; j++) if (berkertas(ad[j]) && stasiunUntuk(ad, j) === s) k++;
  const set = daftarSlot(W, H).filter((x) => x.papan === (s === 'papan'));
  return set[k % set.length];
};

const UMUM: Record<Stasiun, Pose> = {
  wide: {pos: [1.1, 2.75, 5.4], lihat: [-0.45, 1.55, -1.4], up: [0, 1, 0]},
  meja: {pos: [0.05, 3.6, 1.7], lihat: [0, 0.9, 0.2], up: [0, 1, 0]},
  papan: {pos: [0.2, 2.25, -0.55], lihat: [-3.5, 2.15, -1.0], up: [0, 1, 0]},
  jendela: {pos: [0.75, 2.3, 0.1], lihat: [0.75, 2.3, -4], up: [0, 1, 0]},
};

// kamera di depan lembar: lembar jatuh tepat di kertasLayar, sedikit miring agar terasa 3D
const poseSlot = (s: Slot, q: number, W: number, H: number): Pose => {
  const t = kertasLayar(W, H), d = ((s.w * fokus(W, H)) / t.w) * (1.05 - 0.05 * q);
  const dx = t.x + t.w / 2 - W / 2, dy = t.y + t.h / 2 - H / 2;
  const miring = ((s.papan ? 6 : 13) - 4 * q) * (Math.PI / 180);
  // sumbu kamera tetap lurus; hanya lembarnya yang sedikit miring
  const atas: V = s.papan ? [0, 1, 0] : [0, 0, -1], kanan: V = s.papan ? [0, 0, -1] : [1, 0, 0];
  const poros = s.papan ? atas : kanan, sudut = s.papan ? (s.id.endsWith('2') ? -miring : miring) : miring; // meja: kamera condong dari depan
  const geser = tambah(tambah([s.n[0] * d, s.n[1] * d, s.n[2] * d], kanan, -(dx * d) / fokus(W, H)), atas, (dy * d) / fokus(W, H));
  const pos = tambah(s.c, putar(geser, poros, sudut));
  const arah = putar(s.n, poros, sudut);
  return {pos, lihat: tambah(pos, arah, -d), up: putar(atas, poros, sudut)};
};

const poseAdegan = (ad: any[], i: number, q: number, W: number, H: number): Pose => {
  const slot = slotAdegan(ad, i, W, H);
  if (slot) return poseSlot(slot, q, W, H);
  const s = stasiunUntuk(ad, i), p = UMUM[s];
  return {pos: campur(p.pos, p.lihat, (s === 'jendela' ? 0.22 : 0.12) * q), lihat: p.lihat, up: p.up};
};

// satu kamera tanpa potongan untuk frame f
export const kameraFrame = (ad: any[], f: number, fps: number, W: number, H: number, diam?: Stasiun): Pose => {
  if (diam) return UMUM[diam];
  let i = 0;
  ad.forEach((a, k) => { if (f >= Math.round(a.mulai * fps)) i = k; });
  const mulai = Math.round((ad[i]?.mulai ?? 0) * fps), dur = Math.max(1, Math.round((ad[i]?.selesai ?? 3) * fps) - mulai);
  const q = interpolate(f - mulai, [0, dur], [0, 1], {...jepit, easing: Easing.inOut(Easing.sin)});
  const kini = poseAdegan(ad, i, q, W, H);
  if (!i && !slotAdegan(ad, 0, W, H)) return kini;
  const m = interpolate(f - mulai, [0, Math.min(PINDAH, dur)], [0, 1], {...jepit, easing: Easing.inOut(Easing.cubic)});
  const lalu = i ? poseAdegan(ad, i - 1, 1, W, H) : UMUM.wide; // pembuka: dari ruangan menyelam ke meja
  let pos = campur(lalu.pos, kini.pos, m);
  // meja <-> papan: mundur dan naik di tengah jalan agar lensa tidak menabrak lampu
  const s = [stasiunUntuk(ad, Math.max(0, i - 1)), stasiunUntuk(ad, i)];
  const l = Math.sin(Math.PI * m);
  if (s.includes('meja') && s.includes('papan')) pos = tambah(pos, [0.6, 0.3, 1.2], l);
  else if (i) { // lembar ke lembar di tempat yang sama: mundur sebentar, lembar lain yang sudah diperiksa terlihat
    const a = slotAdegan(ad, i - 1, W, H), b = slotAdegan(ad, i, W, H);
    if (a && b && a.id !== b.id) pos = tambah(pos, b.n, (b.papan ? 1.25 : 1.05) * l);
  }
  // arah pandang diputar sebagai toleh (yaw) dan angguk (pitch), tanpa pernah miring ke samping
  const sudut = (q: Pose) => { const v = tambah(q.lihat, q.pos, -1), jarak = Math.hypot(...v); return {jarak, toleh: Math.atan2(-v[0], -v[2]), angguk: Math.asin(v[1] / jarak)}; };
  const a = sudut(lalu), b = sudut(kini), mix = (x: number, y: number) => x + (y - x) * m;
  const t = mix(a.toleh, b.toleh), g = mix(a.angguk, b.angguk), j = mix(a.jarak, b.jarak);
  const arah: V = [-Math.sin(t) * Math.cos(g), Math.sin(g), -Math.cos(t) * Math.cos(g)];
  return {pos, lihat: tambah(pos, arah, j), up: [Math.sin(t) * Math.sin(g), Math.cos(g), Math.cos(t) * Math.sin(g)]};
};

export const basis = (p: Pose) => {
  const z = satuan(tambah(p.pos, p.lihat, -1)), x = satuan(silang(p.up, z));
  return {x, y: silang(z, x), z};
};

const proyeksi = (p: Pose, v: V, W: number, H: number): [number, number] | null => {
  const {x, y, z} = basis(p), r = tambah(v, p.pos, -1), dalam = -titik(r, z);
  if (dalam < 0.1) return null;
  return [W / 2 + (fokus(W, H) * titik(r, x)) / dalam, H / 2 - (fokus(W, H) * titik(r, y)) / dalam];
};

// matrix3d CSS yang memetakan persegi kertasLayar ke lembar 3D pada frame ini
export const matrixKertas = (p: Pose, s: Slot, W: number, H: number): string | null => {
  const t = kertasLayar(W, H);
  const A: number[][] = [];
  for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
    const q = proyeksi(p, tambah(tambah(s.c, s.kanan, (a * s.w) / 2), s.atas, (b * s.h) / 2), W, H);
    if (!q) return null;
    const x = t.x + ((a + 1) / 2) * t.w, y = t.y + ((1 - b) / 2) * t.h, [u, v] = q;
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  }
  for (let k = 0; k < 8; k++) { // eliminasi Gauss
    let m = k;
    for (let r = k + 1; r < 8; r++) if (Math.abs(A[r][k]) > Math.abs(A[m][k])) m = r;
    [A[k], A[m]] = [A[m], A[k]];
    for (let r = 0; r < 8; r++) if (r !== k) { const f = A[r][k] / A[k][k]; for (let c = k; c < 9; c++) A[r][c] -= f * A[k][c]; }
  }
  const h = A.map((r, k) => r[8] / r[k]);
  return `matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`;
};
