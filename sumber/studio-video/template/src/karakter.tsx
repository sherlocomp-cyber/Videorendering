// Tokoh SHERLOCOMP semi-realistis (digambar sendiri): proporsi orang dewasa, cahaya dari kiri atas,
// tanpa garis tepi kartun. Tangan dan kaki memakai IK. Ruang gambar 756 x 1200.
import React from 'react';
import {interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Sherlocomp} from './sherlocomp';
import {SherlocompFoto, WajahFoto} from './fotoTokoh';

export type Pose = 'diam' | 'jelaskan' | 'tunjuk' | 'pikir' | 'kaget' | 'senang' | 'jalan' | 'lari' | 'jongkok' | 'lentera' | 'periksa';
export type Tokoh = 'sherlocomp' | 'sherlocomp-pensil' | 'wajah' | 'detektif' | 'asisten' | 'duo';
const ALIAS: Record<string, any> = {foto: 'sherlocomp', 'sherlocomp-foto': 'sherlocomp', pensil: 'sherlocomp-pensil', 'sherlocomp-wajah': 'wajah', detektifa: 'asisten', 'detektif-perempuan': 'sherlocompa', perempuan: 'sherlocompa', 'wajah-perempuan': 'wajaha', laki: 'detektif', 'detektif-laki': 'detektif'};

type V = [number, number];
type Tangan = 'santai' | 'buka' | 'tunjuk' | 'genggam';
type Mulut = 'netral' | 'senyum' | 'cengir' | 'o';
type P = {ka: V; ki: V; kaki: V; pinggul: number; badan: number; kepala: number; alis: number; miring: number; mata: number; lirik: number;
  tka: Tangan; tki: Tangan; mulut: Mulut};
const DASAR: P = {ka: [506, 690], ki: [250, 690], kaki: [330, 426], pinggul: 640, badan: 0, kepala: 0, alis: 0, miring: 0, mata: 1, lirik: 0, tka: 'santai', tki: 'santai', mulut: 'netral'};
const POSE: Record<Pose, Partial<P>> = {
  diam: {},
  jelaskan: {ka: [590, 548], tka: 'buka', kepala: 2, alis: 3, lirik: 1, mulut: 'senyum'},
  tunjuk: {ka: [668, 318], ki: [262, 590], tka: 'tunjuk', tki: 'genggam', badan: 2, kepala: 3, lirik: 3, miring: 3},
  pikir: {ka: [404, 372], ki: [430, 538], tka: 'genggam', tki: 'santai', kepala: -5, alis: 2, miring: -5, lirik: -3},
  kaget: {ka: [560, 400], ki: [196, 400], tka: 'buka', tki: 'buka', badan: -3, kepala: -2, alis: 9, mata: 1.35, mulut: 'o'},
  senang: {ka: [556, 236], ki: [244, 600], tka: 'genggam', tki: 'genggam', kepala: 4, alis: 5, mata: 0.85, mulut: 'cengir'},
  jalan: {mulut: 'senyum', lirik: 2},
  lari: {badan: 8, alis: 3, lirik: 2, tka: 'genggam', tki: 'genggam', mulut: 'o'},
  jongkok: {pinggul: 828, kaki: [310, 462], badan: 6, kepala: 7, ka: [600, 790], ki: [274, 850], tka: 'genggam', lirik: 3, alis: -2, miring: 4},
  lentera: {ka: [596, 368], tka: 'genggam', kepala: 2, lirik: 3, miring: 2},
  periksa: {ka: [450, 318], ki: [262, 640], tka: 'genggam', tki: 'santai', kepala: 3, alis: -2, mata: 0.85, lirik: 2, badan: 1},
};

type Gaya = {kulit: string; kulitGelap: string; rambut: string; rambutTerang: string; mantel: string; mantelGelap: string; mantelTerang: string; dalam: string; dasi: string; celana: string; sepatu: string; iris: string; bibir: string; serat: string};
// palet pensil: abu hangat seperti logo SHERLOCOMP
const GAYA: Record<'detektif' | 'asisten', Gaya> = {
  detektif: {kulit: '#dcd8d1', kulitGelap: '#6f6a63', rambut: '#2b2926', rambutTerang: '#8b867e', mantel: '#a8a39b', mantelGelap: '#76716a', mantelTerang: '#d5d1ca', dalam: '#55514b', dasi: '#34312d', celana: '#66615a', sepatu: '#2a2723', iris: '#4a4742', bibir: '#8c857d', serat: '#33302b'},
  asisten: {kulit: '#e6e2db', kulitGelap: '#7d776f', rambut: '#34312d', rambutTerang: '#8b867e', mantel: '#8e8981', mantelGelap: '#605b54', mantelTerang: '#c4c0b9', dalam: '#e4e0d9', dasi: '#34312d', celana: '#55514b', sepatu: '#2a2723', iris: '#4a4742', bibir: '#77706a', serat: '#2b2926'},
};

const campur = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp = (a: P, b: P, t: number): P => {
  const h: any = {};
  for (const k of Object.keys(a) as (keyof P)[]) {
    const x = a[k] as any, y = b[k] as any;
    h[k] = Array.isArray(x) ? [campur(x[0], y[0], t), campur(x[1], y[1], t)] : typeof x === 'number' ? campur(x, y, t) : t > 0.4 ? y : x;
  }
  return h;
};
const ik = (s: V, t: V, a: number, b: number, arah: V): {e: V; h: V} => {
  const dx = t[0] - s[0], dy = t[1] - s[1];
  const d = Math.max(Math.abs(a - b) + 1, Math.min(a + b - 0.5, Math.hypot(dx, dy) || 1));
  const s0 = Math.atan2(dy, dx), s1 = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const calon: V[] = [1, -1].map((n) => [s[0] + a * Math.cos(s0 + n * s1), s[1] + a * Math.sin(s0 + n * s1)]);
  const nilai = (p: V) => p[0] * arah[0] + p[1] * arah[1];
  return {e: nilai(calon[0]) > nilai(calon[1]) ? calon[0] : calon[1], h: [s[0] + d * Math.cos(s0), s[1] + d * Math.sin(s0)]};
};
const ruas = (a: V, b: V, ra: number, rb: number) => {
  const s = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, c = Math.cos(s), n = Math.sin(s);
  return `M${a[0] + c * ra} ${a[1] + n * ra} L${b[0] + c * rb} ${b[1] + n * rb} A${rb} ${rb} 0 0 0 ${b[0] - c * rb} ${b[1] - n * rb} L${a[0] - c * ra} ${a[1] - n * ra} A${ra} ${ra} 0 0 0 ${a[0] + c * ra} ${a[1] + n * ra}Z`;
};
const tepi = {stroke: '#1c1a17', strokeOpacity: 0.85, strokeWidth: 2.2, strokeLinejoin: 'round' as const};
const garis = (warna: string, w: number, o: number) => ({fill: 'none', stroke: warna, strokeWidth: w, strokeOpacity: o, strokeLinecap: 'round' as const});

// bentuk kain: warna dasar + tekstur tenun + cahaya
const Kain: React.FC<{d: string; warna: string; id: string; polos?: boolean}> = ({d, warna, id, polos}) => (
  <g>
    <path d={d} fill={warna} {...tepi} />
    {polos ? null : <path d={d} fill={`url(#tenun-${id})`} />}
    <path d={d} fill={`url(#cahaya-${id})`} />
    {polos ? null : <path d={d} fill={`url(#silang-${id})`} mask="url(#sisi-bayang)" />}
  </g>
);

// lengan baju: atas + bawah digambar sebagai satu bentuk agar tidak tampak bersendi
const Lengan: React.FC<{s: V; e: V; h: V; w: Gaya; id: string; sela?: React.ReactNode}> = ({s, e, h, w, id, sela}) => {
  const atas = ruas(s, e, 33, 27), bawah = ruas(e, h, 27, 19);
  const a = Math.atan2(h[1] - e[1], h[0] - e[0]) * 180 / Math.PI;
  const utuh = (d: string) => (
    <g>
      <path d={d} fill="none" stroke="#170d07" strokeOpacity={0.5} strokeWidth={3} strokeLinejoin="round" />
      <path d={d} fill={w.mantel} /><path d={d} fill={`url(#tenun-${id})`} /><path d={d} fill={`url(#cahaya-${id})`} />
    </g>
  );
  return (
    <g>
      {sela ? <>{utuh(atas)}{sela}{utuh(bawah)}</> : utuh(`${atas} ${bawah}`)}
      <path d={`M${e[0] - 14} ${e[1] - 6} q12 10 26 4 M${e[0] - 10} ${e[1] + 9} q9 5 18 1`} {...garis('#0c0805', 3, 0.22)} />
      <g transform={`translate(${h[0]} ${h[1]}) rotate(${a})`}>
        <path d="M-12 -18 L3 -17 L3 17 L-12 18Z" fill="#e9e6df" {...tepi} />
        <path d="M-32 -22 L-9 -21 L-9 21 L-32 22Z" fill={w.mantelGelap} {...tepi} />
        <circle cx={-21} cy={13} r={3.6} fill="#1b120c" />
      </g>
    </g>
  );
};

// kerah mantel tegak seperti di logo
const Kerah: React.FC<{w: Gaya; id: string}> = ({w, id}) => (
  <g>
    <Kain d="M352 326 C332 312 326 292 324 268 C306 296 292 330 282 352 L318 370 L306 386 L366 466 Z" warna={w.mantel} id={id} />
    <Kain d="M404 326 C424 312 430 292 432 268 C452 296 466 330 476 352 L440 370 L452 386 L390 466 Z" warna={w.mantel} id={id} />
    <path d="M324 270 C322 306 334 334 362 450 M432 270 C434 306 422 334 394 450" {...garis('#1c1a17', 2, 0.6)} />
  </g>
);

// tangan: pergelangan di (0,0), jari mengarah ke +y
const Telapak: React.FC<{p: V; sudut: number; bentuk: Tangan; w: Gaya; sisi: number}> = ({p, sudut, bentuk, w, sisi}) => {
  const jari: [V, V, number][] = bentuk === 'buka'
    ? [[[-14, 30], [-22, 66], 7], [[-4, 32], [-5, 74], 7.4], [[7, 32], [11, 72], 7.2], [[16, 28], [26, 60], 6.4], [[-15, 12], [-37, 36], 8.4]]
    : bentuk === 'tunjuk'
      ? [[[-9, 32], [-10, 78], 7.4], [[2, 34], [1, 48], 7.6], [[11, 32], [10, 45], 7.2], [[17, 26], [16, 38], 6.4], [[-17, 16], [-3, 42], 8]]
      : bentuk === 'genggam'
        ? [[[-13, 30], [-9, 45], 8], [[-2, 33], [0, 49], 8], [[9, 32], [10, 46], 7.6], [[17, 26], [17, 39], 6.6], [[-18, 14], [-6, 34], 8.6]]
        : [[[-12, 30], [-13, 61], 7.2], [[-2, 32], [-1, 67], 7.4], [[8, 30], [10, 63], 7], [[16, 26], [18, 52], 6.2], [[-16, 12], [-27, 40], 8.2]];
  return (
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${sudut}) scale(${-sisi} 1)`}>
      {jari.slice(0, 4).map(([a, b, r], i) => <path key={i} d={ruas(a, b, r + 0.8, r - 1.4)} fill={w.kulit} {...tepi} />)}
      <path d="M-17 -2 C-22 14 -21 30 -13 36 C-2 41 14 38 20 28 C23 16 19 6 17 -2Z" fill={w.kulit} {...tepi} />
      <path d={ruas(jari[4][0], jari[4][1], jari[4][2], jari[4][2] - 2)} fill={w.kulit} {...tepi} />
      <path d="M2 -2 C20 6 22 22 16 34 C22 30 24 12 17 -2Z" fill={w.kulitGelap} opacity={0.35} />
      <path d="M-10 26 Q0 30 14 25 M-14 8 Q-8 18 -7 28" {...garis(w.kulitGelap, 1.6, 0.5)} />
    </g>
  );
};

const Kaki: React.FC<{p: V; w: Gaya; hadap: number; miring: number; hak: boolean}> = ({p, w, hadap, miring, hak}) => (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(${miring}) scale(${hadap} 1)`}>
    <path d="M-20 -6 C-22 12 -26 26 -22 34 L52 36 C66 34 62 20 40 15 C26 12 18 4 17 -8Z" fill={w.sepatu} {...tepi} />
    <path d={hak ? 'M-22 33 H56 L55 39 H6 L4 47 H-20Z' : 'M-24 33 H60 L58 42 H-22Z'} fill="#0d0805" />
    <path d="M26 16 Q46 18 55 27" {...garis('#fff', 4, 0.22)} />
    <path d="M-4 4 L14 12 M0 -2 L17 6" {...garis('#c9b28c', 2, 0.45)} />
  </g>
);

type Muka = {p: P; w: Gaya; id: string; pr: boolean; buka: number; kedip: boolean; lirikX: number};
const Wajah: React.FC<Muka> = ({p, w, id, pr, buka, kedip, lirikX}) => {
  const rx = pr ? 14 : 13, ry = (pr ? 6.6 : 5.6) * p.mata;
  const mata = (cx: number, sisi: number) => {
    const y = 201;
    const d = `M${cx - rx} ${y + 1} C${cx - rx * 0.5} ${y - ry * 1.25} ${cx + rx * 0.5} ${y - ry * 1.25} ${cx + rx} ${y - 0.5} C${cx + rx * 0.5} ${y + ry} ${cx - rx * 0.5} ${y + ry} ${cx - rx} ${y + 1}Z`;
    return (
      <g key={sisi}>
        <ellipse cx={cx} cy={y - 4} rx={rx + 6} ry={12} fill={w.kulitGelap} opacity={0.2} />
        {kedip ? (
          <path d={`M${cx - rx} ${y + 1} Q${cx} ${y + 7} ${cx + rx} ${y}`} {...garis('#2b2926', 2.6, 0.9)} />
        ) : (
          <g>
            <clipPath id={`mata-${id}${sisi}`}><path d={d} /></clipPath>
            <path d={d} fill="#ecebe7" />
            <g clipPath={`url(#mata-${id}${sisi})`}>
              <circle cx={cx + lirikX} cy={y} r={6.6} fill={w.iris} />
              <circle cx={cx + lirikX} cy={y} r={6.6} {...garis('#120a05', 1.4, 0.7)} />
              <circle cx={cx + lirikX} cy={y} r={3} fill="#0d0704" />
              <circle cx={cx + lirikX - 2.4} cy={y - 2.4} r={1.7} fill="#fff" />
              <rect x={cx - rx} y={y - ry * 1.3} width={rx * 2} height={ry * 0.75} fill="#2b2926" opacity={0.28} />
            </g>
            <path d={`M${cx - rx - (pr && sisi < 0 ? 4 : 0)} ${y + (pr && sisi < 0 ? -2 : 1)} L${cx - rx} ${y + 1} C${cx - rx * 0.5} ${y - ry * 1.25} ${cx + rx * 0.5} ${y - ry * 1.25} ${cx + rx} ${y - 0.5}${pr && sisi > 0 ? ' l4 -3' : ''}`} {...garis('#1c1a17', pr ? 3.2 : 2.4, 0.95)} />
            <path d={`M${cx - rx + 2} ${y + 3} C${cx - 5} ${y + ry + 1} ${cx + 5} ${y + ry + 1} ${cx + rx - 2} ${y + 2}`} {...garis(w.kulitGelap, 1.3, 0.7)} />
            <path d={`M${cx - rx} ${y - 5} C${cx - 6} ${y - ry * 1.25 - 7} ${cx + 6} ${y - ry * 1.25 - 7} ${cx + rx} ${y - 6}`} {...garis(w.kulitGelap, 1.6, 0.55)} />
          </g>
        )}
      </g>
    );
  };
  const alis = (cx: number, sisi: number) => {
    const y = 187 - p.alis - (sisi > 0 ? Math.max(0, p.miring) : Math.max(0, -p.miring));
    const dlm = cx - sisi * 17, luar = cx + sisi * 18, t = pr ? 3.6 : 6;
    return (
      <g key={sisi}>
        <path d={`M${dlm} ${y + 2} Q${cx + sisi * 4} ${y - 8} ${luar} ${y + 1} Q${cx + sisi * 4} ${y - 8 + t * 0.7} ${dlm} ${y + 2 + t}Z`} fill={w.rambut} opacity={0.92} />
      </g>
    );
  };
  const t = Math.max(buka * 15, p.mulut === 'o' ? 17 : 0);
  const senyum = p.mulut === 'senyum' ? 4 : p.mulut === 'cengir' ? 7 : 0;
  return (
    <g>
      {alis(353, -1)}{alis(403, 1)}
      {mata(353, -1)}{mata(403, 1)}
      {/* hidung: bidang bayang sisi kanan, ujung, lubang */}
      <path d="M383 194 C386 212 391 224 394 232 C392 239 384 240 379 238 C386 232 383 214 380 196Z" fill={w.kulitGelap} opacity={0.32} />
      <path d="M373 196 C373 212 371 224 369 229" {...garis('#fff', 3.5, 0.18)} />
      <path d="M365 232 C362 238 368 241 372 238 C376 242 382 242 385 238 C390 241 395 237 391 231" {...garis(w.kulitGelap, 1.8, 0.85)} />
      <ellipse cx={378} cy={244} rx={13} ry={3} fill={w.kulitGelap} opacity={0.22} />
      {/* mulut */}
      {t > 3 || p.mulut === 'cengir' ? (
        <g>
          <path d={`M${p.mulut === 'o' ? 366 : 358} ${256 - senyum * 0.5} Q378 ${252} ${p.mulut === 'o' ? 390 : 398} ${256 - senyum * 0.5} Q378 ${262 + Math.max(t, senyum * 1.8)} ${p.mulut === 'o' ? 366 : 358} ${256 - senyum * 0.5}Z`} fill="#3a3733" stroke={w.bibir} strokeWidth={pr ? 4.5 : 3.2} strokeLinejoin="round" />
          {p.mulut !== 'o' ? <path d="M365 257 Q378 255 391 257 L389 260 Q378 261 367 260Z" fill="#ecebe7" /> : null}
        </g>
      ) : (
        <g>
          <path d={`M359 ${256 - senyum} Q368 ${252 - senyum * 0.2} 374 ${253} Q378 ${255} 382 ${253} Q388 ${252 - senyum * 0.2} 397 ${256 - senyum} Q378 ${258 + senyum * 0.6} 359 ${256 - senyum}Z`} fill={w.bibir} opacity={pr ? 0.95 : 0.7} />
          <path d={`M363 ${257 - senyum * 0.5} Q378 ${270 + senyum * 0.4} 393 ${257 - senyum * 0.5} Q378 ${260 + senyum * 0.6} 363 ${257 - senyum * 0.5}Z`} fill={w.bibir} opacity={pr ? 0.8 : 0.45} />
          <path d={`M358 ${256 - senyum} Q378 ${257 + senyum * 0.9} 398 ${256 - senyum}`} {...garis('#3a3733', 2, 0.85)} />
        </g>
      )}
      <path d="M368 271 Q378 274 388 271" {...garis(w.kulitGelap, 2.6, 0.35)} />
    </g>
  );
};

const Kepala: React.FC<Muka & {ayun: number}> = (m) => {
  const {w, id, pr, ayun} = m;
  const wajah = pr
    ? 'M318 188 C318 140 346 128 378 128 C410 128 438 140 438 188 C438 226 430 250 414 270 C402 284 390 291 378 291 C366 291 354 284 342 270 C326 250 318 226 318 188Z'
    : 'M314 188 C314 138 344 126 378 126 C412 126 442 138 442 188 C442 218 440 236 432 254 C428 270 412 284 397 292 Q378 299 359 292 C344 284 328 270 324 254 C316 236 314 218 314 188Z';
  return (
    <g>
      {pr ? (
        <g>
          <path d="M312 170 C292 214 300 262 312 290 C324 312 346 312 352 296 L404 296 C412 314 438 310 448 290 C462 256 462 208 444 170Z" fill={w.rambut} {...tepi} />
          <path d="M312 200 C308 240 316 270 330 294 M444 200 C450 240 440 272 428 294" {...garis(w.rambutTerang, 3, 0.55)} />
          <circle cx={438} cy={272} r={30} fill={w.rambut} {...tepi} />
          <path d="M416 262 Q440 248 462 270 M416 278 Q440 268 458 290" {...garis(w.rambutTerang, 2.4, 0.6)} />
        </g>
      ) : null}
      {[[316, -1], [440, 1]].map(([x, s]) => (
        <g key={s}>
          <path d={`M${x} 196 C${x + 17 * s} 188 ${x + 17 * s} 216 ${x + 9 * s} 232 C${x + 4 * s} 242 ${x - 2 * s} 236 ${x - 4 * s} 228Z`} fill={w.kulit} {...tepi} />
          <path d={`M${x + 3 * s} 204 q${8 * s} 6 ${s} 22`} {...garis(w.kulitGelap, 2, 0.6)} />
        </g>
      ))}
      <path d={wajah} fill={w.kulit} {...tepi} />
      <clipPath id={`wajah-${id}`}><path d={wajah} /></clipPath>
      <path d={wajah} fill={`url(#kulit-${id})`} />
      <g clipPath={`url(#wajah-${id})`}>
        <path d="M430 150 C444 200 436 244 404 290 L470 300 L470 140Z" fill={w.kulitGelap} opacity={0.38} filter={`url(#lembut-${id})`} />
        <path d="M322 226 Q340 244 352 262" {...garis(w.kulitGelap, 9, pr ? 0.08 : 0.16)} filter={`url(#lembut-${id})`} />
        {pr ? null : <path d="M322 244 C332 270 354 292 378 297 C402 292 424 270 434 244 C420 268 400 272 394 250 Q378 244 362 250 C356 272 336 268 322 244Z" fill="#3b2a22" opacity={0.13} filter={`url(#lembut-${id})`} />}
        <ellipse cx={340} cy={234} rx={17} ry={10} fill="#8c857d" opacity={pr ? 0.2 : 0.09} filter={`url(#lembut-${id})`} />
        <ellipse cx={418} cy={234} rx={17} ry={10} fill="#8c857d" opacity={pr ? 0.2 : 0.09} filter={`url(#lembut-${id})`} />
        <rect x={300} y={130} width={160} height={pr ? 36 : 48} fill="#1c0d05" opacity={0.3} filter={`url(#lembut-${id})`} />
      </g>
      <Wajah {...m} />
      {pr ? (
        <g>
          <path d="M314 196 C306 140 342 120 382 122 C422 122 452 146 444 204 C436 172 420 162 408 152 C390 176 352 180 332 182 C322 188 318 192 314 196Z" fill={w.rambut} {...tepi} />
          <path d="M330 170 C352 168 384 160 402 142 M320 184 C316 210 318 232 326 250 M438 184 C442 210 438 232 432 248" {...garis(w.rambutTerang, 2.6, 0.7)} />
          <circle cx={314} cy={240} r={5} fill="#c9c5be" {...tepi} />
          {/* topi fedora perempuan */}
          <path d="M320 146 C314 78 340 62 378 66 C418 62 444 80 438 146Z" fill="#4a4641" {...tepi} />
          <path d="M320 126 Q378 140 438 126 L438 147 Q378 160 320 147Z" fill="#2b2926" />
          <path d="M270 160 C286 138 340 130 378 132 C420 130 476 140 488 156 C458 170 420 152 378 152 C336 152 300 174 270 160Z" fill="#4a4641" {...tepi} />
          <path d="M340 84 Q360 74 390 76" {...garis('#fff', 7, 0.16)} />
          <path d={`M428 136 C452 96 ${486 + ayun} 88 ${500 + ayun} 58 C${470 + ayun} 68 436 90 422 132Z`} fill="#d8d5cf" {...tepi} />
        </g>
      ) : (
        <g>
          <path d="M314 162 L314 214 L323 228 L326 190 L332 160Z M442 162 L442 214 L433 228 L430 190 L424 160Z" fill={w.rambut} />
          <path d="M317 182 l1 34 M324 176 l0 30 M439 182 l-1 34 M432 176 l0 30" {...garis(w.rambutTerang, 1.6, 0.7)} />
          {/* topi deerstalker */}
          <Kain d="M306 162 C300 96 338 74 378 74 C418 74 456 96 450 162 C420 146 336 146 306 162Z" warna={w.mantel} id={id} />
          <path d="M378 76 Q372 112 378 150 M336 88 Q320 118 322 154 M420 88 Q436 118 434 154" {...garis('#170d07', 2, 0.45)} />
          <Kain d="M306 160 C300 136 308 112 322 100 C332 118 330 142 326 160Z" warna={w.mantelGelap} id={id} />
          <Kain d="M450 160 C456 136 448 112 434 100 C424 118 426 142 430 160Z" warna={w.mantelGelap} id={id} />
          <Kain d="M304 158 C334 138 422 138 452 158 C464 164 470 172 464 178 C432 160 388 156 378 156 C360 156 324 160 292 178 C286 172 292 164 304 158Z" warna={w.mantelGelap} id={id} />
          <path d="M378 78 C360 58 340 76 366 82 M378 78 C396 58 418 76 390 82" fill={w.mantelGelap} {...tepi} />
          <circle cx={378} cy={78} r={6} fill={w.mantelTerang} {...tepi} />
          <path d="M326 118 Q344 90 370 86" {...garis('#fff', 8, 0.13)} />
        </g>
      )}
    </g>
  );
};

const Leher: React.FC<{w: Gaya}> = ({w}) => (
  <g>
    <path d="M354 262 L352 340 Q378 362 404 340 L402 262Z" fill={w.kulit} {...tepi} />
    <path d="M354 266 Q378 308 402 266 L403 298 Q378 326 353 298Z" fill={w.kulitGelap} opacity={0.55} />
  </g>
);

const Torso: React.FC<{w: Gaya; id: string; pr: boolean; ayun: number; jongkok: number}> = ({w, id, pr, ayun, jongkok}) => {
  const b = (pr ? 890 : 850) - jongkok * 250;
  const badan = pr
    ? 'M354 318 C330 336 296 334 280 356 C272 400 304 440 316 520 L306 600 L450 600 L440 520 C452 440 484 400 476 356 C460 334 426 336 402 318Z'
    : 'M352 318 C326 336 286 334 266 362 C270 420 300 470 310 540 L304 610 L452 610 L446 540 C456 470 486 420 490 362 C470 334 430 336 404 318Z';
  const roKi = `M308 ${pr ? 556 : 566} L${(pr ? 264 : 280) + ayun} ${b} Q${326 + ayun * 0.6} ${b + 14} ${372 + ayun * 0.4} ${b - 8} L376 580Z`;
  const roKa = `M448 ${pr ? 556 : 566} L${(pr ? 492 : 476) + ayun} ${b} Q${430 + ayun * 0.6} ${b + 14} ${384 + ayun * 0.4} ${b - 8} L380 580Z`;
  return (
    <g>
      {pr ? <Kain d={`M320 560 L${284 + ayun} ${b - 30} Q${378 + ayun} ${b + 12} ${472 + ayun} ${b - 30} L436 560Z`} warna={w.celana} id={id} /> : null}
      <Kain d={roKi} warna={w.mantel} id={id} />
      <Kain d={roKa} warna={w.mantel} id={id} />
      <path d={`M340 640 Q330 ${b - 90} ${316 + ayun} ${b - 6} M420 640 Q430 ${b - 90} ${444 + ayun} ${b - 6}`} {...garis('#0c0805', 5, 0.22)} />
      <Kain d={badan} warna={w.mantel} id={id} />
      <path d="M342 324 L378 476 L414 324 Q378 346 342 324Z" fill={pr ? w.dalam : '#e9e6df'} {...tepi} />
      {pr ? null : (
        <g>
          <Kain d="M340 396 L378 476 L416 396 L424 590 L378 612 L332 590Z" warna={w.dalam} id={id} />
          {[500, 534, 568].map((y) => <circle key={y} cx={378} cy={y} r={5.5} fill="#c79b45" {...tepi} />)}
          <path d="M378 540 Q404 570 426 544" fill="none" stroke="#c79b45" strokeWidth={2.6} strokeDasharray="4 3" />
        </g>
      )}
      <path d="M369 330 L387 330 L383 348 L391 430 L378 452 L365 430 L373 348Z" fill={w.dasi} {...tepi} />
      <path d="M380 352 L386 426" {...garis('#fff', 3, 0.2)} />
      <path d="M355 310 L378 338 L360 362 L340 320Z M401 310 L378 338 L396 362 L416 320Z" fill="#efece6" {...tepi} />
      {/* kerah jas */}
      <path d="M342 320 L306 352 L330 372 L316 388 L377 498 L352 384Z" fill={w.mantelGelap} {...tepi} />
      <path d="M414 320 L450 352 L426 372 L440 388 L379 498 L404 384Z" fill={w.mantelGelap} {...tepi} />
      <path d="M308 352 L330 372 M318 390 L372 488" {...garis(w.mantelTerang, 2, 0.8)} />
      <path d="M322 512 l34 6 M400 518 l34 -6" {...garis('#0c0805', 4, 0.4)} />
      {pr ? (
        <g>
          <path d="M314 548 Q378 562 442 548 L444 576 Q378 592 312 576Z" fill="#4c4842" {...tepi} />
          <rect x={362} y={551} width={32} height={30} rx={4} fill="none" stroke="#c79b45" strokeWidth={5} />
          <path d="M296 356 L446 606" {...garis('#1c0f08', 17, 0.95)} /><path d="M296 356 L446 606" {...garis('#85807a', 11, 1)} />
          <Kain d="M416 596 L500 590 L494 672 Q458 690 420 674Z" warna="#77726a" id={id} polos />
          <path d="M416 596 L500 590 L494 634 Q458 648 420 636Z" fill="#59554e" {...tepi} />
          <circle cx={458} cy={636} r={6} fill="#c79b45" />
        </g>
      ) : (
        null
      )}
    </g>
  );
};

// kaca pembesar; bila `perbesar`, mata diperbesar terlihat di dalam lensa
const Kaca: React.FC<{p: V; perbesar: boolean; w: Gaya; lirikX: number}> = ({p, perbesar, w, lirikX}) => (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(-20)`}>
    <path d="M-8 -14 H8 L11 58 Q0 68 -11 58Z" fill="#4a2c18" {...tepi} />
    <path d="M-4 -8 L-3 54" {...garis('#fff', 3, 0.25)} />
    <rect x={-11} y={-22} width={22} height={12} rx={3} fill="#c79b45" {...tepi} />
    <g transform="translate(0 -72)">
      <circle r={52} fill={perbesar ? w.kulit : '#cfe0e4'} fillOpacity={perbesar ? 1 : 0.28} />
      {perbesar ? (
        <g transform="rotate(20)">
          <path d="M-34 -22 Q0 -40 34 -22" {...garis(w.rambut, 9, 0.9)} />
          <path d="M-32 4 C-16 -20 16 -20 32 2 C16 20 -16 20 -32 4Z" fill="#ecebe7" />
          <circle cx={lirikX * 2} cy={1} r={14} fill={w.iris} /><circle cx={lirikX * 2} cy={1} r={6.5} fill="#0d0704" /><circle cx={lirikX * 2 - 5} cy={-5} r={3.6} fill="#fff" />
          <path d="M-32 4 C-16 -20 16 -20 32 2" {...garis('#1c1a17', 5, 1)} />
        </g>
      ) : null}
      <circle r={52} {...garis('#2b1b0c', 15, 1)} /><circle r={52} {...garis('#c79b45', 9, 1)} />
      <path d="M-36 -24 A44 44 0 0 1 6 -44" {...garis('#fff', 7, 0.75)} />
    </g>
  </g>
);
const Lentera: React.FC<{p: V; ayun: number; kelip: number}> = ({p, ayun, kelip}) => (
  <g transform={`translate(${p[0]} ${p[1] + 30}) rotate(${ayun})`}>
    <circle cy={92} r={150} fill="url(#pijar)" opacity={kelip} />
    <path d="M-28 40 C-28 -8 28 -8 28 40" {...garis('#2b1b0c', 7, 1)} />
    <path d="M-28 38 H28 L40 56 H-40Z M-38 128 H38 L44 148 H-44Z" fill="#8a6a2c" {...tepi} />
    <path d="M-31 56 H31 L26 128 H-26Z" fill="#ffe3a0" fillOpacity={0.85} {...tepi} />
    <path d={`M0 116 C-18 106 -6 90 ${kelip * 6 - 6} 72 C6 90 18 106 0 116Z`} fill="#f08a1e" />
    <path d="M-16 58 L-13 126 M16 58 L13 126" {...garis('#2b1b0c', 3, 0.8)} />
  </g>
);

type Props = {tokoh?: Tokoh; pose?: string | string[]; tinggi: number; cermin?: boolean; bicara?: boolean; diam?: boolean};

const Boneka: React.FC<Props & {tokoh: Exclude<Tokoh, 'duo'>; geser?: number; potret?: boolean}> = ({tokoh, pose = 'jelaskan', tinggi, cermin, bicara = true, diam, geser = 0, potret}) => {
  const frame = useCurrentFrame();
  const {fps, width, durationInFrames} = useVideoConfig();
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '') + tokoh;
  const pr = tokoh === 'asisten';
  const f = diam ? 0 : frame + geser;
  const daftar = (Array.isArray(pose) ? pose : [pose]).map((x) => (POSE[x as Pose] ? x : 'diam') as Pose);
  const bagi = Math.max(1, Math.floor(durationInFrames / daftar.length));
  const i = diam ? 0 : Math.min(daftar.length - 1, Math.floor(frame / bagi));
  const nama = daftar[i];
  const ambil = (n: Pose): P => ({...DASAR, ...POSE[n]});
  const tr = diam ? 1 : spring({frame: frame - i * bagi - (i ? 0 : 6), fps, config: {damping: 15, mass: 0.8}});
  const p = lerp(ambil(i ? daftar[i - 1] : 'diam'), ambil(nama), tr);

  const gerak = nama === 'jalan' || nama === 'lari';
  const lari = nama === 'lari';
  const tempuh = (lari ? 0.9 : 1.8) * fps;
  const sisa = !diam && i === 0 && gerak ? interpolate(frame, [0, tempuh], [1, 0], {extrapolateRight: 'clamp'}) : 0;
  const langkahKuat = diam || !gerak ? 0 : i === 0 ? Math.min(1, sisa * 5) : 1;
  const masuk = diam || gerak ? 1 : spring({frame, fps, config: {damping: 16, mass: 0.8}});
  const fase = (f / fps) * Math.PI * 2 * (lari ? 2.1 : 1.15);

  const napas = diam ? 0 : Math.sin(f / 19);
  const goyang = diam ? 0 : Math.sin(f / 29);
  const omong = bicara && !diam && !gerak && ['jelaskan', 'tunjuk', 'senang', 'lentera'].includes(nama);
  const buka = omong && Math.sin(f / 19) > -0.6 ? Math.abs(Math.sin(f / 2.3) * Math.sin(f / 5.1 + 1)) : 0;
  const kedip = !diam && (f + Math.floor(random(tokoh) * 60)) % 89 < 4;
  const lirikX = p.lirik + (diam ? 0 : Math.round(random(`${tokoh}-${Math.floor(f / 47)}`) * 4 - 2));
  const jongkok = Math.max(0, Math.min(1, (p.pinggul - 640) / 210));
  const lompat = -Math.abs(Math.sin(fase)) * (lari ? 30 : 12) * langkahKuat;
  const y = p.pinggul + lompat;
  const w = GAYA[tokoh];
  const turun = y - 640 - (jongkok ? 0 : napas * 2.5);

  const sasar = (t: V, sisi: number): V => {
    const ayun = Math.sin(fase + (sisi > 0 ? Math.PI : 0)) * (lari ? 140 : 80) * langkahKuat;
    const aktif = sisi > 0 && omong ? 1 : 0;
    return [t[0] + ayun + aktif * Math.sin(f / 9) * 12 + goyang * 2,
      t[1] + (jongkok > 0.5 ? 0 : lompat + napas * 3) - (lari ? 100 * langkahKuat : 0) - aktif * Math.abs(Math.sin(f / 7.5)) * 14];
  };
  const lengan = (sisi: number, t: V) => {
    const s: V = [378 + sisi * (pr ? 84 : 94), 374 + turun];
    const r = ik(s, sasar(t, sisi), 168, 158, [sisi * 0.55, 1.4]);
    return {s, ...r, sudut: (Math.atan2(r.h[1] - r.e[1], r.h[0] - r.e[0]) * 180) / Math.PI - 90};
  };
  const depan = lengan(1, p.ka), belakang = lengan(-1, p.ki);
  const kaki = (sisi: number) => {
    const fz = fase + (sisi > 0 ? 0 : Math.PI);
    const jalanX = 378 + sisi * 16 + Math.sin(fz) * (lari ? 190 : 105);
    const x = campur(sisi < 0 ? p.kaki[0] : p.kaki[1], jalanX, langkahKuat);
    const angkat = Math.max(0, Math.cos(fz)) * (lari ? 150 : 60) * langkahKuat;
    const s: V = [378 + sisi * 34, y];
    const r = ik(s, [x, 1128 - angkat], 252, 246, langkahKuat > 0.3 ? [1, 0] : [sisi, 0]);
    return {s, ...r, miring: angkat * (lari ? 0.3 : 0.2), hadap: langkahKuat > 0.3 ? 1 : sisi};
  };
  const kk = [kaki(-1), kaki(1)];
  const kibas = goyang * 4 - Math.sin(fase) * 22 * langkahKuat;
  const bawa = nama === 'periksa' || nama === 'jongkok';
  const sisaP = potret ? '0 40 756 660' : '0 0 756 1200';
  const rasio = potret ? 0.75 : 1;

  return (
    <div style={{height: tinggi * rasio, width: tinggi * 756 / (potret ? 880 : 1200), position: 'relative', opacity: Math.min(1, masuk * 2),
      translate: `${(cermin ? -1 : 1) * sisa * width * 0.6}px ${(1 - masuk) * tinggi * 0.2}px`}}>
      <svg viewBox={sisaP} width="100%" height="100%" style={{overflow: potret ? 'hidden' : 'visible', scale: `${cermin ? 1 : -1} 1`, filter: 'drop-shadow(0 12px 14px rgba(30,22,14,.24))'}}>
        <defs>
          <pattern id={`tenun-${id}`} width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(52)">
            <path d="M0 2 H7 M5 7.5 H11" stroke={w.serat} strokeWidth={1.3} strokeLinecap="round" opacity={0.42} />
          </pattern>
          <pattern id={`silang-${id}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
            <path d="M0 4 H8" stroke="#1c1a17" strokeWidth={1.2} opacity={0.34} />
          </pattern>
          <filter id={`pensil-${id}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed={Math.floor(f / 4) % 3} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <linearGradient id={`cahaya-${id}`} x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0" stopColor="#000" stopOpacity="0.12" /><stop offset="0.22" stopColor="#fff1d6" stopOpacity="0.17" /><stop offset="0.55" stopColor="#000" stopOpacity="0.02" /><stop offset="1" stopColor="#0d0704" stopOpacity="0.46" />
          </linearGradient>
          <radialGradient id={`kulit-${id}`} cx="0.36" cy="0.34" r="0.78"><stop offset="0" stopColor="#ffe8d2" stopOpacity="0.45" /><stop offset="0.55" stopColor="#ffe8d2" stopOpacity="0" /><stop offset="1" stopColor={w.kulitGelap} stopOpacity="0.45" /></radialGradient>
          <filter id={`lembut-${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
          <linearGradient id="g-sisi" x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stopColor="#000" /><stop offset="0.75" stopColor="#fff" /></linearGradient>
          <mask id="sisi-bayang" maskUnits="userSpaceOnUse" x="-200" y="-100" width="1200" height="1400"><rect x={150} y={-100} width={420} height={1400} fill="url(#g-sisi)" /><rect x={570} y={-100} width={400} height={1400} fill="#fff" /></mask>
          <radialGradient id="pijar"><stop offset="0" stopColor="#ffcf66" stopOpacity="0.6" /><stop offset="1" stopColor="#ffcf66" stopOpacity="0" /></radialGradient>
        </defs>
        <g filter={`url(#pensil-${id})`}>
        {potret ? null : <ellipse cx={378} cy={1172} rx={170 + jongkok * 50} ry={15} fill="#1d140d" opacity={0.25} />}
        {kk.map((k, n) => (
          <g key={n}>
            <Kain d={ruas(k.s, k.e, pr ? 30 : 37, pr ? 20 : 27)} warna={pr ? '#4d4a45' : w.celana} id={id} polos={pr} />
            <Kain d={ruas(k.e, k.h, pr ? 21 : 27, pr ? 11 : 19)} warna={pr ? '#4d4a45' : w.celana} id={id} polos={pr} />
            <Kaki p={k.h} w={w} hadap={k.hadap} miring={k.miring} hak={pr} />
          </g>
        ))}
        <g transform={`rotate(${p.badan + goyang * 0.35} 378 ${y})`}>
          <Lengan s={belakang.s} e={belakang.e} h={belakang.h} w={w} id={id} />
          <Telapak p={belakang.h} sudut={belakang.sudut} bentuk={p.tki} w={w} sisi={-1} />
          <g transform={`translate(0 ${turun})`}>
            <Leher w={w} />
            <Torso w={w} id={id} pr={pr} ayun={kibas * 0.8} jongkok={jongkok} />
            {pr ? null : <Kerah w={w} id={id} />}
            <g transform={`translate(0 ${-napas * 1.5}) rotate(${p.kepala + goyang + buka} 378 300)`}>
              <Kepala p={p} w={w} id={id} pr={pr} buka={buka} kedip={kedip} lirikX={lirikX} ayun={kibas * 0.6} />
            </g>
          </g>
          <Lengan s={depan.s} e={depan.e} h={depan.h} w={w} id={id} />
          {bawa ? <Kaca p={[depan.h[0] - 4, depan.h[1] + 6]} perbesar={nama === 'periksa' && tr > 0.85} w={w} lirikX={lirikX} /> : null}
          {nama === 'lentera' ? <Lentera p={depan.h} ayun={goyang * 6} kelip={0.85 + 0.15 * Math.sin(f / 3.7) * Math.sin(f / 7)} /> : null}
          <Telapak p={depan.h} sudut={depan.sudut} bentuk={p.tka} w={w} sisi={1} />
        </g>
        </g>
      </svg>
    </div>
  );
};

const Susun: React.FC<Props & {potret?: boolean}> = (props) => {
  const tokoh = ALIAS[String(props.tokoh)] ?? props.tokoh ?? 'detektif';
  if (tokoh === 'sherlocomp') return <SherlocompFoto tinggi={props.tinggi} cermin={props.cermin} diam={props.diam} pose={props.pose} potret={props.potret} bicara={props.bicara} />;
  if (tokoh === 'sherlocompa') return <SherlocompFoto wanita tinggi={props.tinggi} cermin={props.cermin} diam={props.diam} pose={props.pose} potret={props.potret} bicara={props.bicara} />;
  if (tokoh === 'wajaha') return <WajahFoto wanita tinggi={props.tinggi} cermin={props.cermin} diam={props.diam} pose={props.pose} bicara={props.bicara} />;
  if (tokoh === 'wajah') return <WajahFoto tinggi={props.tinggi} cermin={props.cermin} diam={props.diam} pose={props.pose} bicara={props.bicara} />;
  if (tokoh === 'sherlocomp-pensil') return <Sherlocomp tinggi={props.tinggi * 0.75} cermin={props.cermin} diam={props.diam} pose={props.pose} />;
  if (tokoh !== 'duo') return <Boneka {...props} tokoh={GAYA[tokoh] ? tokoh : 'detektif'} />;
  return (
    <div style={{display: 'flex', alignItems: 'flex-end'}}>
      <Boneka {...props} tokoh="asisten" pose={props.pose ?? 'diam'} tinggi={props.tinggi * 0.95} bicara={false} geser={31} />
      <div style={{marginLeft: -props.tinggi * 0.24}}><Boneka {...props} tokoh="detektif" /></div>
    </div>
  );
};
export const Karakter: React.FC<Props> = (props) => <Susun {...props} />;
// Potret: kepala sampai pinggul, menempel di tepi bawah layar.
export const Potret: React.FC<Props> = (props) => <Susun {...props} tinggi={props.tinggi * (['sherlocomp', 'sherlocompa', 'wajah', 'wajaha', 'perempuan', 'detektif-perempuan', 'wajah-perempuan'].includes(String(props.tokoh)) || props.tokoh === 'sherlocomp-pensil' ? 1 : 1.02)} potret />;
