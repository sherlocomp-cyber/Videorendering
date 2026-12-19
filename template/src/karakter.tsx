// Tokoh SHERLOCOMP: boneka vektor bersendi (digambar sendiri). Tangan dan kaki memakai IK:
// sebuah pose cukup menyebut posisi telapak, siku/lutut dihitung. Ruang gambar 756 x 1200.
import React from 'react';
import {interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type Pose = 'diam' | 'jelaskan' | 'tunjuk' | 'pikir' | 'kaget' | 'senang' | 'jalan' | 'lari' | 'jongkok' | 'lentera';
export type Tokoh = 'detektif' | 'asisten' | 'duo' | 'murid' | 'murida';

type V = [number, number];
type Tangan = 'santai' | 'buka' | 'tunjuk' | 'genggam';
type Mulut = 'netral' | 'senyum' | 'cengir' | 'o';
// ka = tangan peraga, ki = tangan satunya
type P = {ka: V; ki: V; kaki: V; pinggul: number; badan: number; kepala: number; alis: number; miring: number; mata: number; lirik: number;
  tka: Tangan; tki: Tangan; mulut: Mulut};
const DASAR: P = {ka: [498, 748], ki: [258, 748], kaki: [318, 438], pinggul: 730, badan: 0, kepala: 0, alis: 0, miring: 0, mata: 1, lirik: 0, tka: 'santai', tki: 'santai', mulut: 'netral'};
const POSE: Record<Pose, Partial<P>> = {
  diam: {},
  jelaskan: {ka: [610, 530], tka: 'buka', kepala: 3, alis: 5, lirik: 3, mulut: 'senyum'},
  tunjuk: {ka: [704, 350], ki: [268, 640], tka: 'tunjuk', tki: 'genggam', badan: 3, kepala: 4, lirik: 7, miring: 6},
  pikir: {ka: [420, 430], ki: [432, 590], tka: 'genggam', kepala: -7, alis: 4, miring: -10, lirik: -6},
  kaget: {ka: [592, 372], ki: [164, 372], tka: 'buka', tki: 'buka', badan: -4, kepala: -3, alis: 20, mata: 1.35, mulut: 'o'},
  senang: {ka: [600, 196], ki: [240, 640], tka: 'genggam', tki: 'genggam', kepala: 6, alis: 9, mata: 0.8, mulut: 'cengir'},
  jalan: {mulut: 'senyum', lirik: 5},
  lari: {badan: 9, alis: 6, lirik: 6, tka: 'genggam', tki: 'genggam', mulut: 'o'},
  jongkok: {pinggul: 925, kaki: [262, 510], badan: 6, kepala: 8, ka: [640, 850], ki: [278, 915], tka: 'genggam', lirik: 6, alis: -3, miring: 8},
  lentera: {ka: [622, 392], tka: 'genggam', kepala: 3, lirik: 6, miring: 4},
};

const G = '#1e1812';
const g = {stroke: G, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const tipis = {...g, strokeWidth: 3, fill: 'none'};

type Gaya = {kulit: string; bayang: string; rambut: string; baju: string; bajuGelap: string; celana: string; sepatu: string; lengan: string; kotak?: boolean};
const GAYA: Record<Exclude<Tokoh, 'duo'>, Gaya> = {
  detektif: {kulit: '#f0c7a0', bayang: '#d79d77', rambut: '#33241a', baju: '#94714a', bajuGelap: '#6f5133', celana: '#4a4138', sepatu: '#4b2a1a', lengan: '#94714a', kotak: true},
  asisten: {kulit: '#f3cdaa', bayang: '#dca27f', rambut: '#6b3f25', baju: '#2f5d57', bajuGelap: '#21443f', celana: '#7d3b3b', sepatu: '#3a241a', lengan: '#2f5d57'},
  murid: {kulit: '#e9b98c', bayang: '#c98f62', rambut: '#241a14', baju: '#fbf8ef', bajuGelap: '#d9d3c2', celana: '#a8322c', sepatu: '#26211d', lengan: '#fbf8ef'},
  murida: {kulit: '#eebf93', bayang: '#cd9368', rambut: '#f6f2e8', baju: '#fbf8ef', bajuGelap: '#d9d3c2', celana: '#a8322c', sepatu: '#26211d', lengan: '#fbf8ef'},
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

// IK dua ruas; `arah` memilih sisi tekukan
const ik = (s: V, t: V, a: number, b: number, arah: V): {e: V; h: V} => {
  const dx = t[0] - s[0], dy = t[1] - s[1];
  const d = Math.max(Math.abs(a - b) + 1, Math.min(a + b - 0.5, Math.hypot(dx, dy) || 1));
  const s0 = Math.atan2(dy, dx), s1 = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const calon: V[] = [1, -1].map((n) => [s[0] + a * Math.cos(s0 + n * s1), s[1] + a * Math.sin(s0 + n * s1)]);
  const nilai = (p: V) => p[0] * arah[0] + p[1] * arah[1];
  return {e: nilai(calon[0]) > nilai(calon[1]) ? calon[0] : calon[1], h: [s[0] + d * Math.cos(s0), s[1] + d * Math.sin(s0)]};
};
// ruas meruncing dengan ujung bulat
const ruas = (a: V, b: V, ra: number, rb: number) => {
  const s = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, c = Math.cos(s), n = Math.sin(s);
  return `M${a[0] + c * ra} ${a[1] + n * ra} L${b[0] + c * rb} ${b[1] + n * rb} A${rb} ${rb} 0 0 0 ${b[0] - c * rb} ${b[1] - n * rb} L${a[0] - c * ra} ${a[1] - n * ra} A${ra} ${ra} 0 0 0 ${a[0] + c * ra} ${a[1] + n * ra}Z`;
};
const Anggota: React.FC<{s: V; e: V; h: V; r: [number, number, number]; warna: string; pola?: string; kerut?: boolean}> = ({s, e, h, r, warna, pola, kerut = true}) => {
  const d = [ruas(s, e, r[0], r[1]), ruas(e, h, r[1], r[2])];
  return (
    <g>
      {d.map((x, i) => <path key={i} d={x} fill={warna} {...g} strokeWidth={10} />)}
      {d.map((x, i) => <path key={i} d={x} fill={warna} />)}
      {pola ? d.map((x, i) => <path key={i} d={x} fill={pola} />) : null}
      {d.map((x, i) => <path key={i} d={x} fill="url(#g-baju)" />)}
      {kerut ? (() => { const a = Math.atan2(h[1] - s[1], h[0] - s[0]) * 180 / Math.PI; return <g transform={`translate(${e[0]} ${e[1]}) rotate(${a})`}><path d="M-4 -22 Q8 -12 -2 -2 M6 -26 Q18 -14 8 -4 M-6 20 Q6 12 -2 4" fill="none" stroke={G} strokeWidth={2.5} strokeLinecap="round" opacity={0.4} /></g>; })() : null}
      <path d={ruas([e[0] + 6, e[1] + 4], [h[0] + 6, h[1]], r[1] * 0.45, r[2] * 0.4)} fill="#000" opacity={0.14} />
    </g>
  );
};

const Telapak: React.FC<{p: V; sudut: number; bentuk: Tangan; w: Gaya}> = ({p, sudut, bentuk, w}) => (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(${sudut})`}>
    {bentuk === 'buka' ? (
      <path d="M-22 -4 C-30 18 -44 24 -46 38 C-42 48 -30 40 -22 32 L-24 68 Q-18 78 -12 68 L-9 40 L-6 76 Q1 86 6 76 L6 40 L12 70 Q20 78 23 68 L20 36 L27 56 Q36 62 37 50 C34 26 28 8 22 -4Z" fill={w.kulit} {...g} />
    ) : bentuk === 'tunjuk' ? (
      <g>
        <path d="M-4 30 L-6 92 Q4 104 13 92 L15 30" fill={w.kulit} {...g} />
        <path d="M-23 -4 C-32 20 -28 46 -6 50 C18 54 30 34 22 -4Z" fill={w.kulit} {...g} />
        <path d="M-24 14 Q-6 20 -2 36 M2 40 Q14 38 20 28" {...tipis} />
      </g>
    ) : bentuk === 'genggam' ? (
      <g>
        <path d="M-25 -4 C-36 24 -26 52 0 52 C28 52 36 24 24 -4Z" fill={w.kulit} {...g} />
        <path d="M-18 40 Q-14 26 -8 40 Q-4 26 4 41 Q9 28 16 38 M-28 10 Q-6 12 -4 28" {...tipis} />
      </g>
    ) : (
      <g>
        <path d="M-20 -4 C-30 22 -28 50 -10 60 C6 68 22 56 24 36 L22 -4Z" fill={w.kulit} {...g} />
        <path d="M-20 16 C-36 26 -34 44 -22 46 M-6 40 L-7 61 M8 40 L9 58" {...tipis} />
      </g>
    )}
    {bentuk === 'buka' ? <g fill="#fff" opacity={0.55}>{[[-18, 72], [-3, 80], [12, 74], [32, 58]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={4.5} ry={5.5} />)}</g> : null}
    {bentuk === 'buka' ? <path d="M-6 20 Q4 30 14 22 M-22 36 Q-12 40 -4 38" {...tipis} strokeWidth={2} opacity={0.5} /> : null}
    {bentuk === 'tunjuk' ? <g><ellipse cx={4} cy={90} rx={5} ry={6} fill="#fff" opacity={0.55} /><path d="M-4 60 H14 M-5 74 H14" {...tipis} strokeWidth={2} opacity={0.5} /></g> : null}
    {bentuk === 'genggam' ? <g fill="#fff" opacity={0.4}>{[-16, -6, 6, 15].map((x, i) => <ellipse key={i} cx={x} cy={44 + (i % 2) * -2} rx={4} ry={3} />)}</g> : null}
    <path d="M-25 -12 H25 V4 H-25Z" fill={w === GAYA.detektif || w === GAYA.asisten ? '#f6f1e4' : w.lengan} {...g} strokeWidth={4} />
    <circle cx={16} cy={-4} r={3.4} fill={w === GAYA.detektif || w === GAYA.asisten ? '#e0b450' : '#d9d3c2'} stroke={G} strokeWidth={1.6} />
  </g>
);

const Kaki: React.FC<{p: V; w: Gaya; hadap: number; miring: number}> = ({p, w, hadap, miring}) => (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(${miring}) scale(${hadap} 1)`}>
    <path d="M-28 -16 C-30 8 -34 22 -28 30 L58 30 C70 28 68 8 44 2 C30 -2 24 -8 22 -18Z" fill={w.sepatu} {...g} />
    <path d="M-30 28 H60 L58 40 H-28Z" fill="#17100b" {...g} />
    <path d="M-6 -2 L22 6 M0 -12 L24 -4 M36 6 Q30 16 32 28" {...tipis} />
    <path d="M-6 -2 L24 -4 M0 -12 L22 6" stroke="#d9c39a" strokeWidth={3} fill="none" />
    <path d="M-24 22 Q10 26 62 22" stroke="#c9a46a" strokeWidth={2} strokeDasharray="4 5" fill="none" />
    <path d="M36 10 Q52 10 56 20" stroke="#fff" strokeWidth={5} fill="none" opacity={0.3} strokeLinecap="round" />
    <path d="M38 4 Q54 12 58 28" {...tipis} strokeWidth={2} opacity={0.7} />
    <path d="M-30 33 H60" stroke="#6b5a48" strokeWidth={1.5} strokeDasharray="3 4" />
    <path d="M-28 -20 Q-2 -12 24 -20 V-8 Q-2 0 -28 -8Z" fill="#000" opacity={0.22} />
    {[-2, 8, 18].map((x) => <circle key={x} cx={x} cy={x * 0.4 - 4} r={2.2} fill="#d9c39a" />)}
  </g>
);

type Muka = {p: P; w: Gaya; tokoh: string; buka: number; kedip: boolean; lirikX: number};
const Wajah: React.FC<Muka> = ({p, w, tokoh, buka, kedip, lirikX}) => {
  const perempuan = tokoh === 'asisten' || tokoh === 'murida';
  const anak = tokoh === 'murid' || tokoh === 'murida';
  const rx = anak ? 17 : 15, ry = (anak ? 14 : 11) * p.mata;
  const mata = (cx: number, sisi: number) => {
    const d = `M${cx - rx} 232 Q${cx} ${232 - ry * 1.7} ${cx + rx} 232 Q${cx} ${232 + ry * 1.35} ${cx - rx} 232Z`;
    return kedip ? <path d={`M${cx - rx} 233 Q${cx} 242 ${cx + rx} 233`} {...g} fill="none" /> : (
      <g>
        <clipPath id={`m-${tokoh}${sisi}`}><path d={d} /></clipPath>
        <path d={d} fill="#fffdf8" />
        <g clipPath={`url(#m-${tokoh}${sisi})`}>
          <circle cx={cx + lirikX} cy={233} r={anak ? 11 : 9.5} fill={anak ? '#3a2416' : perempuan ? '#5a3b1e' : '#3d5b73'} />
          <circle cx={cx + lirikX} cy={233} r={anak ? 11 : 9.5} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={2} />
          <path d={`M${cx + lirikX - 6} 237 L${cx + lirikX - 3} 234 M${cx + lirikX + 6} 237 L${cx + lirikX + 3} 234 M${cx + lirikX} 241 V237`} stroke="#fff" strokeOpacity={0.28} strokeWidth={1.4} />
          <circle cx={cx + lirikX} cy={233} r={4.8} fill={G} />
          <circle cx={cx + lirikX + 3.5} cy={229} r={3.2} fill="#fff" />
        </g>
        <path d={d} {...tipis} />
        <path d={`M${cx - rx + 1} 226 Q${cx} ${226 - ry * 1.9} ${cx + rx - 1} 226`} {...tipis} strokeWidth={2} opacity={0.45} />
        <circle cx={cx - sisi * (rx - 2)} cy={233} r={2.2} fill="#e58a7c" opacity={0.8} />
        {perempuan ? <path d={`M${cx - sisi * rx + 0} 236 l${-sisi * 3} 3`} {...tipis} strokeWidth={2} opacity={0.7} /> : null}
        <path d={`M${cx - rx + 5} ${238 + ry * 0.7} Q${cx} ${242 + ry} ${cx + rx - 5} ${238 + ry * 0.7}`} {...tipis} strokeWidth={2} opacity={0.3} />
        <path d={`M${cx - rx} 232 Q${cx} ${232 - ry * 1.7} ${cx + rx} 232${perempuan ? ` l${sisi * 6} -7` : ''}`} {...g} fill="none" />
      </g>
    );
  };
  const alis = (cx: number, sisi: number) => {
    const y = 206 - p.alis - (sisi > 0 ? Math.max(0, p.miring) : Math.max(0, -p.miring));
    return <path d={`M${cx - 23} ${y + 3 + (sisi < 0 ? 0 : -2)} Q${cx} ${y - 9} ${cx + 23} ${y + 3 + (sisi > 0 ? 0 : -2)}`} fill="none" stroke={tokoh === 'murida' ? '#3b2a1e' : w.rambut} strokeWidth={perempuan ? 6 : 10} strokeLinecap="round" />;
  };
  const t = Math.max(buka * 26, p.mulut === 'o' ? 24 : 0);
  return (
    <g>
      {alis(345, -1)}{alis(415, 1)}
      {mata(345, -1)}{mata(415, 1)}
      <path d="M386 236 Q392 260 399 270 Q392 279 378 276" {...tipis} strokeWidth={4} />
      <path d="M370 280 Q382 285 394 280" {...tipis} strokeWidth={2.5} opacity={0.35} />
      <path d="M374 277 q3 3 7 1 M392 277 q-3 3 -7 1" {...tipis} strokeWidth={2.2} opacity={0.7} />
      <path d="M380 240 Q386 262 391 272" stroke="#fff" strokeWidth={5} fill="none" opacity={0.2} strokeLinecap="round" />
      <path d="M378 284 V294" {...tipis} strokeWidth={2} opacity={0.22} />
      {p.alis > 8 ? <path d="M340 180 Q382 170 424 180 M348 192 Q382 184 416 192" {...tipis} strokeWidth={2} opacity={0.3} /> : null}
      {perempuan && !anak ? <path d="M362 299 Q372 294 382 297 Q392 294 402 299" fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.4} /> : null}
      <path d="M364 322 Q382 330 400 322" {...tipis} strokeWidth={2.5} opacity={0.3} />
      <ellipse cx={322} cy={272} rx={20} ry={11} fill="#e0685a" opacity={anak || perempuan ? 0.3 : 0.14} />
      <ellipse cx={434} cy={272} rx={20} ry={11} fill="#e0685a" opacity={anak || perempuan ? 0.3 : 0.14} />
      {p.mulut === 'cengir' ? (
        <g>
          <path d={`M350 292 Q382 ${322 + t} 414 292Z`} fill="#6e2620" {...g} />
          <path d="M356 295 Q382 303 408 295 L406 293 H358Z" fill="#fff" />
        </g>
      ) : t > 4 ? (
        <g>
          <ellipse cx={382} cy={299 + t * 0.2} rx={p.mulut === 'o' ? 15 : 23 - t * 0.2} ry={t / 2 + 2} fill="#6e2620" {...g} strokeWidth={4} />
          {t > 12 ? <ellipse cx={382} cy={299 + t * 0.52} rx={10} ry={t * 0.13} fill="#d96b62" /> : null}
        </g>
      ) : (
        <path d={p.mulut === 'senyum' ? 'M356 293 Q382 314 408 293' : 'M360 298 Q382 303 404 296'} {...g} fill="none" stroke={perempuan ? '#8e2f2a' : G} strokeWidth={perempuan ? 7 : 5} />
      )}
    </g>
  );
};

// kepala: rambut belakang, wajah, lalu rambut depan dan topi/kerudung
const Kepala: React.FC<Muka & {ayun: number}> = (m) => {
  const {w, tokoh, ayun} = m;
  const wajah = tokoh === 'detektif'
    ? 'M298 188 C292 254 306 306 342 336 Q360 350 382 350 Q404 350 422 336 C452 306 466 254 458 188 C446 140 310 140 298 188Z'
    : 'M296 196 C292 272 326 340 379 344 C432 340 464 272 460 196 C450 136 306 136 296 196Z';
  return (
    <g>
      {tokoh === 'murida' ? <path d={`M252 232 C244 84 514 84 506 232 C500 330 530 ${420 + ayun} 548 ${470 + ayun} C470 500 290 500 210 ${470 - ayun} C228 ${420 - ayun} 258 330 252 232Z`} fill={w.rambut} {...g} /> : null}
      {tokoh === 'asisten' ? (
        <g>
          <circle cx={292} cy={292} r={52} fill={w.rambut} {...g} />
          <path d="M262 278 Q292 256 318 290 M258 302 Q290 280 314 316 M272 326 Q290 312 300 336" {...tipis} />
          <path d="M286 190 C270 260 296 300 316 312 L450 300 C486 250 486 190 466 160Z" fill={w.rambut} {...g} />
        </g>
      ) : null}
      {tokoh !== 'murida' ? [[298, -1], [458, 1]].map(([x, s]) => (
        <g key={x}><ellipse cx={x} cy={248} rx={18} ry={28} fill={w.kulit} {...g} /><path d={`M${x - 4 * s} 232 q${11 * s} 8 ${3 * s} 30`} {...tipis} /></g>
      )) : null}
      <path d={wajah} fill={w.kulit} {...g} />
      <path d="M432 170 C466 236 448 306 396 344 C444 334 470 270 459 188Z" fill={w.bayang} opacity={0.55} />
      <clipPath id={`wj-${tokoh}`}><path d={wajah} /></clipPath>
      <path d={wajah} fill="url(#g-kulit)" />
      <g clipPath={`url(#wj-${tokoh})`}>
        <path d="M306 214 C300 262 316 306 342 328 C322 296 312 256 318 204Z" fill="#fff" opacity={0.18} />
        <path d="M296 330 Q382 372 462 330 V360 H296Z" fill={w.bayang} opacity={0.45} />
      </g>
      <Wajah {...m} />
      {tokoh === 'detektif' ? (
        <g>
          <path d="M300 176 L296 248 L312 238 L318 188Z M456 176 L460 248 L444 238 L438 188Z" fill={w.rambut} {...g} />
          <path d="M300 176 L296 248 L312 238 L318 188Z M456 176 L460 248 L444 238 L438 188Z" fill="url(#g-rambut)" />
          <path d="M304 196 l-3 30 M310 192 l-2 34 M452 196 l3 30 M446 192 l2 34" stroke="#6b5240" strokeWidth={2} opacity={0.7} />
          <path d="M290 184 C284 72 472 72 466 184 C420 156 336 156 290 184Z" fill={w.baju} {...g} />
          <path d="M290 184 C284 72 472 72 466 184 C420 156 336 156 290 184Z" fill="url(#kotak-detektif)" />
          <path d="M378 98 Q372 130 380 164 M330 112 Q310 140 312 172 M426 112 Q446 140 444 172" {...tipis} />
          <path d="M298 178 C340 148 416 148 458 178 M284 200 C340 170 416 170 472 200" {...tipis} strokeWidth={2} strokeDasharray="6 6" stroke="#f1ddb0" />
          <path d="M318 122 Q340 100 366 98" stroke="#fff" strokeWidth={8} fill="none" opacity={0.2} strokeLinecap="round" />
          <path d="M304 216 l-8 24 M312 210 l-6 30 M452 216 l8 24 M444 210 l6 30" {...tipis} strokeWidth={2} stroke="#8a6a4c" />
          <path d="M290 182 C330 150 426 150 466 182 C480 186 492 196 488 206 C420 172 336 172 268 206 C264 196 276 186 290 182Z" fill={w.bajuGelap} {...g} />
          <path d="M378 100 C352 66 332 92 360 104 M378 100 C404 66 424 92 396 104" fill={w.bajuGelap} {...g} />
          <circle cx={378} cy={101} r={9} fill={w.bajuGelap} {...g} />
        </g>
      ) : tokoh === 'asisten' ? (
        <g>
          <path d="M298 196 C300 150 350 140 384 150 C420 138 458 160 458 200 C420 172 396 176 384 158 C366 184 330 188 298 196Z" fill={w.rambut} {...g} />
          <path d={`M456 200 q22 40 4 ${74 + ayun} q16 -6 14 -28`} {...g} fill="none" stroke={w.rambut} strokeWidth={8} />
          <path d="M302 164 C298 52 458 52 454 164Z" fill="#4a3428" {...g} />
          <path d="M304 140 Q378 156 452 140 L454 164 Q378 182 302 164Z" fill="#9b2f2a" {...g} />
          <path d="M254 176 C262 146 494 146 502 176 C470 200 286 200 254 176Z" fill="#4a3428" {...g} />
          <path d="M326 86 Q356 66 396 72" stroke="#fff" strokeWidth={8} fill="none" opacity={0.22} strokeLinecap="round" />
          <path d="M316 176 Q346 150 380 162 M332 186 Q356 168 376 166 M392 164 Q426 156 448 184 M270 290 Q286 330 318 322" {...tipis} strokeWidth={2.5} stroke="#c08a5e" />
          <path d="M262 174 C300 154 456 154 494 174" {...tipis} strokeWidth={2} strokeDasharray="5 7" stroke="#b9a186" />
          <circle cx={440} cy={150} r={11} fill="#e0b450" {...g} strokeWidth={3} />
          <path d="M442 142 C470 100 500 96 512 70 C486 76 452 104 440 144Z" fill="#d8cdb6" {...g} strokeWidth={3} />
          <circle cx={296} cy={290} r={7} fill="#e8b84a" {...g} strokeWidth={3} />
        </g>
      ) : tokoh === 'murid' ? (
        <g>
          <path d="M296 204 C290 150 320 132 378 132 C436 132 466 150 460 204 C440 170 420 174 404 160 C380 182 330 172 296 204Z" fill={w.rambut} {...g} />
          <path d="M300 160 C300 76 340 80 378 92 C416 80 456 76 456 160 Q378 138 300 160Z" fill="#1d1a19" {...g} />
          <path d="M300 160 C300 76 340 80 378 92 C416 80 456 76 456 160 Q378 138 300 160Z" fill="url(#g-rambut)" />
          <path d="M310 150 Q378 128 446 150 V138 Q378 116 310 138Z" fill="#2c2826" />
          <path d="M320 112 Q330 96 348 92 M408 92 Q426 96 436 112" stroke="#fff" strokeWidth={4} fill="none" opacity={0.18} strokeLinecap="round" />
          {Array.from({length: 14}, (_, i) => <path key={i} d={`M${312 + i * 10} 146 v-${14 + (i % 3) * 3}`} stroke="#555" strokeWidth={1.5} opacity={0.5} />)}
          <path d="M306 140 Q378 118 450 140 M378 94 V124" stroke="#6a615c" strokeWidth={4} fill="none" />
        </g>
      ) : (
        <g>
          <path d="M252 236 C244 84 514 84 506 236 C500 320 462 372 379 386 C296 372 258 320 252 236Z M300 196 C296 272 326 342 379 346 C432 342 462 272 456 196 C446 138 312 138 300 196Z" fill={w.rambut} fillRule="evenodd" {...g} />
          <path d="M300 190 C322 136 436 136 456 190 C420 162 340 162 300 190Z" fill="#cfc8b6" {...g} />
          <path d="M312 176 Q340 150 378 148 M330 184 Q356 166 388 160 M400 160 Q430 164 448 182" {...tipis} strokeWidth={2} stroke="#9c957f" />
          <path d="M252 236 C244 84 514 84 506 236 C500 320 462 372 379 386 C296 372 258 320 252 236Z" fill="url(#g-rambut)" opacity={0.5} />
          <path d="M276 190 Q272 290 330 352 M482 196 Q486 290 430 354" {...tipis} opacity={0.5} />
        </g>
      )}
    </g>
  );
};

// badan atas (bahu di y=392, pinggang y=690) + bagian bawah yang berayun
const Bawahan: React.FC<{tokoh: string; w: Gaya; y: number; ayun: number; jongkok: number}> = ({tokoh, w, y, ayun, jongkok}) => {
  const H = (tokoh === 'detektif' ? 215 : tokoh === 'asisten' ? 340 : tokoh === 'murida' ? 372 : 0) * (1 - jongkok * (tokoh === 'detektif' ? 0.45 : 0.1));
  if (!H) return <path d={`M300 ${y - 52} H456 L466 ${y + 30} Q378 ${y + 52} 290 ${y + 30}Z`} fill={w.celana} {...g} />;
  const kiri = (tokoh === 'detektif' ? 270 : 250) - jongkok * 40 + ayun, kanan = (tokoh === 'detektif' ? 486 : 512) + jongkok * 40 + ayun, b = y - 40 + H;
  const dKiri = `M300 ${y - 40} L${kiri} ${b} Q${kiri + 36} ${b + 12} ${352 + ayun * 0.4} ${b - 6} L364 ${y + 70} L378 ${y - 40}Z`;
  const dKanan = `M456 ${y - 40} L${kanan} ${b} Q${kanan - 36} ${b + 12} ${404 + ayun * 0.4} ${b - 6} L392 ${y + 70} L378 ${y - 40}Z`;
  const d = tokoh === 'detektif' ? '' : `M306 ${y - 40} C290 ${y + 60} ${kiri + 8} ${b - 90} ${kiri} ${b} Q${kiri + 34} ${b + 22} ${kiri + 67} ${b + 2} Q${kiri + 101} ${b + 24} ${378 + ayun} ${b + 4} Q${kanan - 101} ${b + 24} ${kanan - 67} ${b + 2} Q${kanan - 34} ${b + 22} ${kanan} ${b} C${kanan - 8} ${b - 90} 466 ${y + 60} 450 ${y - 40}Z`;
  const warna = tokoh === 'detektif' ? w.baju : w.celana;
  return (
    <g>
      {tokoh === 'detektif' ? (
        <g>
          {[dKiri, dKanan].map((p, i) => <g key={i}><path d={p} fill={warna} {...g} />{w.kotak ? <path d={p} fill={`url(#kotak-${tokoh})`} /> : null}<path d={p} fill="url(#g-baju)" /></g>)}
          <path d={`M364 ${y + 70} L${352 + ayun * 0.4} ${b - 6} M392 ${y + 70} L${404 + ayun * 0.4} ${b - 6}`} stroke="#000" strokeWidth={6} opacity={0.25} />
          <path d={`M${kiri + 14} ${b - 14} Q${kiri + 50} ${b - 4} ${344 + ayun * 0.4} ${b - 18} M${kanan - 14} ${b - 14} Q${kanan - 50} ${b - 4} ${412 + ayun * 0.4} ${b - 18}`} {...tipis} strokeWidth={2} strokeDasharray="6 5" stroke="#e8d3a8" />
          {[y + 90, y + 130].map((yy) => <circle key={yy} cx={yy === y + 90 ? 360 : 396} cy={yy} r={6} fill="#6d4a3a" {...g} strokeWidth={3} />)}
        </g>
      ) : <path d={d} fill={warna} {...g} />}
      {tokoh !== 'detektif' && w.kotak ? <path d={d} fill={`url(#kotak-${tokoh})`} /> : null}
      {tokoh !== 'detektif' ? <path d={`M430 ${y} L${kanan} ${b} L${kanan - 60} ${b + 6} L404 ${y + 10}Z`} fill="#000" opacity={0.18} /> : null}
      {tokoh === 'detektif'
        ? <path d={`M298 ${y + 30} L284 ${y + 84} L326 ${y + 92} L334 ${y + 38}Z M458 ${y + 30} L472 ${y + 84} L430 ${y + 92} L422 ${y + 38}Z`} {...tipis} />
        : <path d={`M340 ${y + 6} Q322 ${b - 120} ${312 + ayun} ${b - 4} M378 ${y + 14} Q384 ${b - 110} ${378 + ayun} ${b - 6} M420 ${y + 6} Q436 ${b - 120} ${446 + ayun} ${b - 4}`} {...tipis} />}
    </g>
  );
};

const Torso: React.FC<{tokoh: string; w: Gaya; ayun: number}> = ({tokoh, w, ayun}) => {
  const luar = 'M352 350 C318 366 272 368 264 410 C276 490 298 590 298 694 Q378 718 458 694 C458 590 480 490 492 410 C484 368 438 366 404 350Z';
  return (
    <g>
      <path d="M352 310 V376 Q378 400 404 376 V310Z" fill={w.bayang} {...g} />
      <path d={luar} fill={w.baju} {...g} />
      {w.kotak ? <path d={luar} fill={`url(#kotak-${tokoh})`} /> : null}
      <path d="M352 362 C330 378 290 382 278 414 C288 492 310 592 311 682 M404 362 C426 378 466 382 478 414 C468 492 446 592 445 682" {...tipis} strokeWidth={2} strokeDasharray="7 7" opacity={0.55} />
      <path d="M284 470 C292 540 306 610 308 690 L332 694 C326 610 310 530 300 472Z" fill="#fff" opacity={0.1} />
      <path d="M312 560 q22 8 30 26 M446 540 q-20 12 -24 30 M322 660 q18 -6 34 4" {...tipis} strokeWidth={2.5} opacity={0.4} />
      <path d="M430 390 C462 470 440 600 434 704 L458 694 C458 590 480 490 492 410Z" fill="#000" opacity={0.18} />
      <path d={luar} fill="url(#g-baju)" />
      <path d="M300 470 q18 -8 34 4 M456 470 q-18 -8 -34 4 M312 640 q26 10 50 2 M444 636 q-26 10 -50 2" {...tipis} strokeWidth={2} opacity={0.35} />
      {tokoh === 'detektif' || tokoh === 'asisten' ? (
        <g>
          <path d="M338 364 L378 520 L418 364 Q378 388 338 364Z" fill="#f6f1e4" {...g} />
          <path d="M338 452 L378 516 L418 452 L424 694 Q378 718 332 694Z" fill={tokoh === 'detektif' ? '#6d4a3a' : '#b98d4f'} {...g} />
          {[556, 598, 640].map((y) => <g key={y}><circle cx={378} cy={y} r={9} fill="#e0b450" {...g} strokeWidth={3} /><circle cx={375} cy={y - 3} r={3} fill="#fff3c4" /></g>)}
          <path d="M340 640 h24 M392 640 h24 M370 420 l16 8 M369 446 l20 10" {...tipis} strokeWidth={3} opacity={0.7} />
          <path d="M378 626 Q414 668 438 634" fill="none" stroke="#e0b450" strokeWidth={5} strokeDasharray="7 4" />
          <path d="M366 384 L390 384 L384 404 L396 484 L378 506 L360 484 L372 404Z" fill="#9b2f2a" {...g} strokeWidth={4} />
          <path d="M372 410 L384 420 M372 430 L388 442 M370 452 L390 464" stroke="#d8736a" strokeWidth={2.5} opacity={0.6} />
          <rect x={366} y={440} width={24} height={6} rx={2} fill="#e0b450" {...g} strokeWidth={2.5} />
          {tokoh === 'asisten' ? <g><ellipse cx={420} cy={398} rx={11} ry={14} fill="#f1e2c4" {...g} strokeWidth={3} /><path d="M420 390 q5 6 0 14 q-5 -4 0 -14" fill="#b98d4f" /></g> : null}
          <path d="M350 344 L378 384 L348 400 L336 362Z M406 344 L378 384 L408 400 L420 362Z" fill="#fff" {...g} strokeWidth={4} />
          <path d="M338 362 L296 396 L322 420 L306 434 L376 540 L346 420Z M418 362 L460 396 L434 420 L450 434 L380 540 L410 420Z" fill={w.bajuGelap} {...g} />
        </g>
      ) : (
        <g>
          <path d="M378 396 V696" {...tipis} />
          {[440, 500, 560, 620].map((y) => <circle key={y} cx={390} cy={y} r={6} fill={w.bajuGelap} {...g} strokeWidth={3} />)}
          <path d="M306 476 H352 V520 Q329 532 306 520Z" {...tipis} />
          <path d="M318 470 L322 500 M326 468 L330 500" stroke={G} strokeWidth={3} /><path d="M318 470 L322 500" stroke="#2f6fb0" strokeWidth={3} />
          <path d="M310 484 H348" stroke="#e8e2d0" strokeWidth={2} opacity={0.6} />
          {tokoh === 'murid' ? <g><path d="M350 342 L378 376 L346 406 L332 362Z M406 342 L378 376 L410 406 L424 362Z" fill="#fff" {...g} strokeWidth={4} /><path d="M364 378 H392 L386 396 L398 486 L378 508 L358 486 L370 396Z" fill="#a8322c" {...g} /></g> : null}
          <path d="M298 670 Q378 694 458 670 L458 694 Q378 718 298 694Z" fill="#2b2522" {...g} />
          <rect x={362} y={684} width={32} height={18} rx={3} fill="#e0b450" {...g} strokeWidth={3} /><rect x={370} y={689} width={16} height={8} rx={1.5} fill="none" stroke={G} strokeWidth={2} />
        </g>
      )}
      {tokoh === 'detektif' ? (
        <g>
          <path d={`M338 358 C280 366 244 386 224 ${506 + ayun} Q266 ${532 + ayun} 318 ${512 + ayun} C318 470 330 430 346 404Z M418 358 C476 366 512 386 532 ${506 - ayun} Q490 ${532 - ayun} 438 ${512 - ayun} C438 470 426 430 410 404Z`} fill={w.baju} {...g} />
          <path d={`M338 358 C280 366 244 386 224 ${506 + ayun} Q266 ${532 + ayun} 318 ${512 + ayun} C318 470 330 430 346 404Z M418 358 C476 366 512 386 532 ${506 - ayun} Q490 ${532 - ayun} 438 ${512 - ayun} C438 470 426 430 410 404Z`} fill="url(#kotak-detektif)" />
        </g>
      ) : null}
      {tokoh === 'asisten' ? (
        <g>
          <path d="M304 388 L466 672" stroke={G} strokeWidth={22} /><path d="M304 388 L466 672" stroke="#8a5a34" strokeWidth={14} />
          <path d="M430 650 H524 L516 742 Q478 758 438 742Z" fill="#8a5a34" {...g} />
          <path d="M428 648 H526 L520 692 Q478 712 434 692Z" fill="#6b4226" {...g} />
          <circle cx={478} cy={694} r={9} fill="#e0b450" {...g} strokeWidth={3} />
        </g>
      ) : null}
    </g>
  );
};

const Kaca: React.FC<{p: V}> = ({p}) => (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(28)`}>
    <path d="M-9 -10 H9 L12 62 Q0 72 -12 62Z" fill="#5c3a22" {...g} />
    <circle cy={-66} r={58} fill="#cfe8ee" fillOpacity={0.4} stroke={G} strokeWidth={22} />
    <circle cy={-66} r={58} fill="none" stroke="#d9a93c" strokeWidth={13} />
    <path d="M-36 -74 Q-30 -106 2 -110" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);
const Lentera: React.FC<{p: V; ayun: number; kelip: number}> = ({p, ayun, kelip}) => (
  <g transform={`translate(${p[0]} ${p[1] + 24}) rotate(${ayun})`}>
    <circle cy={104} r={130} fill="url(#cahaya)" opacity={kelip} />
    <path d="M-34 46 C-34 -10 34 -10 34 46" fill="none" {...g} strokeWidth={9} />
    <path d="M-34 44 H34 L48 66 H-48Z M-46 144 H46 L54 168 H-54Z" fill="#c9962e" {...g} />
    <path d="M-38 66 H38 L32 144 H-32Z" fill="#ffe7a0" fillOpacity={0.85} {...g} />
    <path d={`M0 130 C-24 118 -8 100 ${kelip * 6 - 6} 82 C8 100 24 118 0 130Z`} fill="#ef7a1a" {...g} strokeWidth={3} />
    <path d="M-20 68 L-16 142 M20 68 L16 142" {...tipis} />
  </g>
);

type Props = {tokoh?: Tokoh; pose?: Pose | Pose[]; tinggi: number; cermin?: boolean; bicara?: boolean; diam?: boolean};

const Boneka: React.FC<Props & {tokoh: Exclude<Tokoh, 'duo'>; geser?: number}> = ({tokoh, pose = 'jelaskan', tinggi, cermin, bicara = true, diam, geser = 0}) => {
  const frame = useCurrentFrame();
  const {fps, width, durationInFrames} = useVideoConfig();
  const f = diam ? 0 : frame + geser;
  const daftar = (Array.isArray(pose) ? pose : [pose]).map((x) => (POSE[x] ? x : 'diam'));
  const bagi = Math.max(1, Math.floor(durationInFrames / daftar.length));
  const i = diam ? 0 : Math.min(daftar.length - 1, Math.floor(frame / bagi));
  const nama = daftar[i];
  const ambil = (n: Pose): P => ({...DASAR, ...POSE[n]});
  // peralihan halus dari pose sebelumnya (adegan pertama berangkat dari sikap diam)
  const tr = diam ? 1 : spring({frame: frame - i * bagi - (i ? 0 : 6), fps, config: {damping: 13, mass: 0.7}});
  const p = lerp(ambil(i ? daftar[i - 1] : 'diam'), ambil(nama), tr);

  // masuk layar
  const gerak = nama === 'jalan' || nama === 'lari';
  const lari = nama === 'lari';
  const tempuh = (lari ? 0.9 : 1.8) * fps;
  const sisa = !diam && i === 0 && gerak ? interpolate(frame, [0, tempuh], [1, 0], {extrapolateRight: 'clamp'}) : 0;
  const langkahKuat = diam || !gerak ? 0 : i === 0 ? Math.min(1, sisa * 5) : 1;
  const masuk = diam || gerak ? 1 : spring({frame, fps, config: {damping: 14, mass: 0.7}});
  const fase = (f / fps) * Math.PI * 2 * (lari ? 2.1 : 1.25);

  const napas = diam ? 0 : Math.sin(f / 17);
  const goyang = diam ? 0 : Math.sin(f / 23);
  const omong = bicara && !diam && !gerak && (nama === 'jelaskan' || nama === 'tunjuk' || nama === 'senang' || nama === 'lentera');
  const buka = omong && Math.sin(f / 19) > -0.6 ? Math.abs(Math.sin(f / 2.3) * Math.sin(f / 5.1 + 1)) : 0;
  const kedip = !diam && (f + Math.floor(random(tokoh) * 60)) % 79 < 4;
  const lirikX = p.lirik + (diam ? 0 : Math.round(random(`${tokoh}-${Math.floor(f / 47)}`) * 4 - 2));
  const jongkok = Math.max(0, Math.min(1, (p.pinggul - 730) / 195));
  const lompat = -Math.abs(Math.sin(fase)) * (lari ? 34 : 14) * langkahKuat;
  const y = p.pinggul + lompat;

  const w = GAYA[tokoh];
  const turun = y - 700 - (jongkok ? 0 : napas * 3);
  // bahu mengikuti badan; telapak bergerak halus, gerak peraga saat bicara
  const bahu = (x: number): V => [x, 410 + turun];
  const sasar = (t: V, sisi: number): V => {
    const ayun = Math.sin(fase + (sisi > 0 ? Math.PI : 0)) * (lari ? 150 : 90) * langkahKuat;
    const aktif = sisi > 0 && omong ? 1 : 0;
    return [t[0] + ayun + aktif * Math.sin(f / 8) * 13 + goyang * 3,
      t[1] + (jongkok > 0.5 ? 0 : lompat + napas * 4) - (lari ? 110 * langkahKuat : 0) - aktif * Math.abs(Math.sin(f / 6.5)) * 15];
  };
  const lengan = (sisi: number, t: V) => {
    const s = bahu(378 + sisi * 92);
    const r = ik(s, sasar(t, sisi), 162, 152, [sisi, 1.5]);
    return {s, ...r, sudut: (Math.atan2(r.h[1] - r.e[1], r.h[0] - r.e[0]) * 180) / Math.PI - 90};
  };
  const depan = lengan(1, p.ka), belakang = lengan(-1, p.ki);
  const kaki = (sisi: number) => {
    const fz = fase + (sisi > 0 ? 0 : Math.PI);
    const jalanX = 378 + sisi * 18 + Math.sin(fz) * (lari ? 190 : 100);
    const x = campur(sisi < 0 ? p.kaki[0] : p.kaki[1], jalanX, langkahKuat);
    const angkat = Math.max(0, Math.cos(fz)) * (lari ? 150 : 62) * langkahKuat;
    const s: V = [378 + sisi * 40, y];
    const r = ik(s, [x, 1132 - angkat], 207, 201, langkahKuat > 0.3 ? [1, 0] : [sisi, 0]);
    return {s, ...r, miring: angkat * (lari ? 0.3 : 0.2), hadap: langkahKuat > 0.3 ? 1 : sisi};
  };
  const kk = [kaki(-1), kaki(1)];
  const pola = w.kotak ? `url(#kotak-${tokoh})` : undefined;
  const bawahKaki = tokoh === 'murida' ? w.bajuGelap : w.celana;
  const balik = cermin ? 1 : -1;
  const kibas = goyang * 5 - Math.sin(fase) * 24 * langkahKuat;
  const panjang = (l: ReturnType<typeof lengan>) => <Anggota s={l.s} e={l.e} h={l.h} r={[37, 28, 22]} warna={w.lengan} pola={pola} />;
  const bawa = tokoh === 'detektif' && (nama === 'jongkok' || nama === 'diam');

  return (
    <div style={{height: tinggi, width: tinggi * 756 / 1200, position: 'relative', opacity: Math.min(1, masuk * 2),
      translate: `${(cermin ? -1 : 1) * sisa * width * 0.6}px ${(1 - masuk) * tinggi * 0.25}px`}}>
      <svg viewBox="0 0 756 1200" width="100%" height="100%" style={{overflow: 'visible', scale: `${balik} 1`, filter: 'drop-shadow(0 0 2px #fff6dc) drop-shadow(0 8px 12px rgba(0,0,0,.4))'}}>
        <defs>
          <pattern id={`kotak-${tokoh}`} width="46" height="46" patternUnits="userSpaceOnUse">
            <path d="M0 12 H46 M12 0 V46" stroke="#4a3320" strokeWidth="7" opacity="0.35" />
            <path d="M0 32 H46 M32 0 V46" stroke="#e8d3a8" strokeWidth="2.5" opacity="0.5" />
          </pattern>
          <radialGradient id="g-kulit" cx="0.4" cy="0.36" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#7a3a1c" stopOpacity="0.3" /></radialGradient>
          <linearGradient id="g-baju" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.26" /></linearGradient>
          <linearGradient id="g-rambut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.25" /></linearGradient>
          <radialGradient id="cahaya"><stop offset="0" stopColor="#ffd86b" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd86b" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx={378} cy={1174} rx={170 + jongkok * 40} ry={18} fill="#000" opacity={0.28} />
        {kk.map((k, n) => (
          <g key={n}>
            <Anggota s={k.s} e={k.e} h={k.h} r={[42, 31, 23]} warna={bawahKaki} />
            <Kaki p={k.h} w={w} hadap={k.hadap} miring={k.miring} />
          </g>
        ))}
        <g transform={`rotate(${p.badan + goyang * 0.5} 378 ${y})`}>
          {panjang(belakang)}
          <Telapak p={belakang.h} sudut={belakang.sudut} bentuk={p.tki} w={w} />
          <Bawahan tokoh={tokoh} w={w} y={y} ayun={kibas} jongkok={jongkok} />
          <g transform={`translate(0 ${turun})`}>
            <Torso tokoh={tokoh} w={w} ayun={kibas * 0.5} />
            <g transform={`translate(0 ${napas * -2}) rotate(${p.kepala + goyang * 1.2 + buka * 1.5} 378 350)`}>
              <Kepala p={p} w={w} tokoh={tokoh} buka={buka} kedip={kedip} lirikX={lirikX} ayun={kibas * 0.6} />
            </g>
          </g>
          {panjang(depan)}
          {bawa ? <Kaca p={[depan.h[0], depan.h[1] + 22]} /> : null}
          {tokoh === 'asisten' && nama === 'lentera' ? <Lentera p={depan.h} ayun={goyang * 6} kelip={0.85 + 0.15 * Math.sin(f / 3.7) * Math.sin(f / 7)} /> : null}
          <Telapak p={depan.h} sudut={depan.sudut} bentuk={p.tka} w={w} />
        </g>
      </svg>
    </div>
  );
};

export const Karakter: React.FC<Props> = (props) => {
  const tokoh = props.tokoh ?? 'detektif';
  if (tokoh !== 'duo') return <Boneka {...props} tokoh={GAYA[tokoh] ? tokoh : 'detektif'} />;
  return (
    <div style={{display: 'flex', alignItems: 'flex-end'}}>
      <Boneka {...props} tokoh="asisten" pose={props.pose ?? 'diam'} tinggi={props.tinggi * 0.93} bicara={false} geser={31} />
      <div style={{marginLeft: -props.tinggi * 0.16}}><Boneka {...props} tokoh="detektif" /></div>
    </div>
  );
};

// Potret: tokoh setengah badan (kepala sampai pinggul), keluar dari tepi bawah. Tidak tampak melayang.
export const Potret: React.FC<Props & {potong?: number}> = ({potong = 0.7, ...props}) => (
  <div style={{height: props.tinggi * (potong + 0.07), overflowY: 'clip', overflowX: 'visible', position: 'relative'}}>
    <div style={{paddingTop: props.tinggi * 0.07}}><Karakter {...props} /></div>
  </div>
);
