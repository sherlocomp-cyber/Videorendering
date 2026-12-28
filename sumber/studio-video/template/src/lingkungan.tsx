// Lingkungan selain ruang kantor: penuh satu kanvas, tanpa bingkai, tiga lapis kedalaman (jauh, tengah, depan).
// Semua digambar kode dengan palet SHERLOCOMP (cokelat, krem, emas, merah). Tengah layar dibuat tenang untuk isi.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {BUTIR} from './tekstur';
import type {NamaLatar} from './pilihVisual';

const EMAS = '#c99a3b', MERAH = '#a81f17', KREM = '#f7f0df', COKELAT = '#5b3a1c';
type P = {w: number; h: number; u: number; g: number; benih: string};

const Bukti: React.FC<P> = ({w, h, u, g, benih}) => {
  const kartu = [[0.06, 0.1, -8], [0.8, 0.07, 7], [0.02, 0.44, 5], [0.86, 0.4, -6], [0.1, 0.8, -4], [0.74, 0.84, 9]];
  const titik = kartu.map(([x, y]) => [x * w + 90 * u, y * h + 10 * u]);
  return (
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      {Array.from({length: 9}, (_, k) => <path key={k} d={`M${-40 * u} ${(k + 0.4) * h / 9}q${w * 0.25} ${(random(`${benih}a${k}`) - 0.5) * 120 * u} ${w * 0.5} 0t${w * 0.6} 0`} fill="none" stroke={COKELAT} strokeWidth={3 * u} opacity={0.14} />)}
      <path d={titik.map(([x, y], k) => `${k ? 'L' : 'M'}${x} ${y}`).join('')} fill="none" stroke={MERAH} strokeWidth={4 * u} opacity={0.6} />
      {kartu.map(([x, y, r], k) => (
        <g key={k} transform={`translate(${x * w + Math.sin(g / 90 + k) * 4 * u} ${y * h}) rotate(${r} ${90 * u} ${110 * u})`}>
          <rect x={10 * u} y={18 * u} width={180 * u} height={220 * u} fill="#2f1d0c" opacity={0.28} />
          <rect width={180 * u} height={220 * u} fill={KREM} />
          <rect x={14 * u} y={14 * u} width={152 * u} height={140 * u} fill={k % 2 ? '#8a6a42' : '#b08d5c'} />
          <circle cx={90 * u} cy={70 * u} r={30 * u} fill="#4a321a" opacity={0.6} />
          <path d={`M${40 * u} ${154 * u}q${50 * u} ${-80 * u} ${100 * u} 0Z`} fill="#4a321a" opacity={0.6} />
          <path d={`M${24 * u} ${178 * u}H${150 * u}M${24 * u} ${198 * u}H${110 * u}`} stroke={COKELAT} strokeWidth={6 * u} opacity={0.45} />
          <circle cx={90 * u} cy={10 * u} r={14 * u} fill={EMAS} />
        </g>
      ))}
    </svg>
  );
};

const Digital: React.FC<P> = ({w, h, u, g, benih}) => (
  <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
    {Array.from({length: Math.ceil(w / (108 * u)) + 1}, (_, k) => <path key={`v${k}`} d={`M${k * 108 * u} 0V${h}`} stroke={EMAS} strokeWidth={2 * u} opacity={0.14} />)}
    {Array.from({length: Math.ceil(h / (108 * u)) + 1}, (_, k) => <path key={`h${k}`} d={`M0 ${k * 108 * u}H${w}`} stroke={EMAS} strokeWidth={2 * u} opacity={0.14} />)}
    {Array.from({length: 14}, (_, k) => {
      const t = (60 + random(`${benih}b${k}`) * 180 + Math.sin(g / 24 + k) * 14) * u;
      return <rect key={k} x={(k * w) / 14 + 8 * u} y={h - t} width={w / 14 - 16 * u} height={t} fill={k === 9 ? MERAH : EMAS} opacity={k === 9 ? 0.75 : 0.34} />;
    })}
    <path d={Array.from({length: 9}, (_, k) => `${k ? 'L' : 'M'}${(k * w) / 8} ${h * 0.15 - k * 9 * u + random(`${benih}l${k}`) * 90 * u}`).join('')} fill="none" stroke={KREM} strokeWidth={5 * u} opacity={0.3} strokeDasharray={3000 * u} strokeDashoffset={3000 * u * Math.max(0, 1 - (g % 300) / 70)} />
    <path d={`M0 ${h * 0.995}H${w}`} stroke={EMAS} strokeWidth={6 * u} opacity={0.7} />
  </svg>
);

// ruangan sehari-hari: jendela samar di satu sisi, rak, meja, tanaman
const Nyata: React.FC<P & {balik: boolean}> = ({w, h, u, g, balik}) => (
  <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
    <g transform={balik ? `translate(${w} 0) scale(-1 1)` : undefined}>
      <path d={`M${-60 * u} 0H${w * 0.44}L${w * 0.72} ${h * 0.74}H${-60 * u}Z`} fill="#fff3cf" opacity={0.38 + 0.03 * Math.sin(g / 50)} />
      {[0.17, 0.33].map((t) => (
        <g key={t}>
          <path d={`M${w * 0.62} ${h * t}H${w + 40 * u}`} stroke={COKELAT} strokeWidth={16 * u} />
          {Array.from({length: 8}, (_, k) => <rect key={k} x={w * 0.64 + k * 44 * u} y={h * t - (96 + (k % 3) * 18) * u} width={34 * u} height={(88 + (k % 3) * 18) * u} fill={[MERAH, COKELAT, EMAS, '#7a5a33'][k % 4]} opacity={0.62} />)}
        </g>
      ))}
      <path d={`M0 ${h * 0.76}H${w}V${h}H0Z`} fill="#6b4421" opacity={0.85} />
      <path d={`M0 ${h * 0.76}H${w}`} stroke={EMAS} strokeWidth={8 * u} />
      <g transform={`translate(${110 * u} ${h * 0.76})`}>
        {[-42, -14, 16, 44].map((r, k) => <ellipse key={r} cy={-150 * u} rx={24 * u} ry={74 * u} fill="#4f5a2a" opacity={0.9} transform={`rotate(${r + Math.sin(g / 60 + k) * 2} 0 ${-70 * u})`} />)}
        <path d={`M${-58 * u} ${-84 * u}H${58 * u}L${42 * u} 0H${-42 * u}Z`} fill={MERAH} />
      </g>
    </g>
  </svg>
);

// kota malam berhujan: siluet dua lapis, lampu jendela bokeh
const Malam: React.FC<P> = ({w, h, u, g, benih}) => (
  <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
    <circle cx={w * 0.8} cy={h * 0.13} r={70 * u} fill={KREM} opacity={0.85} />
    <circle cx={w * 0.8} cy={h * 0.13} r={150 * u} fill={KREM} opacity={0.1} />
    {[0, 1].map((lapis) => Array.from({length: 11}, (_, i) => {
      const lb = w / 10, x = i * lb - lapis * lb * 0.5, t = h * (0.14 + random(`${benih}g${lapis}${i}`) * 0.2) * (lapis ? 0.7 : 1);
      return (
        <g key={`${lapis}-${i}`}>
          <rect x={x} y={h * (lapis ? 0.9 : 0.82) - t} width={lb - 6 * u} height={t + h * 0.2} fill={lapis ? '#140c05' : '#2c1b0c'} />
          {Array.from({length: 4}, (_, k) => random(`${benih}j${lapis}${i}${k}`) > 0.45 ? <rect key={k} x={x + 18 * u + (k % 2) * 38 * u} y={h * (lapis ? 0.9 : 0.82) - t + (26 + Math.floor(k / 2) * 46) * u} width={18 * u} height={26 * u} fill={EMAS} opacity={lapis ? 0.8 : 0.5} /> : null)}
        </g>
      );
    }))}
    {Array.from({length: 46}, (_, k) => {
      const y = (random(`${benih}y${k}`) * h + g * (26 + (k % 5) * 4) * u) % h, x = random(`${benih}x${k}`) * w;
      return <path key={k} d={`M${x} ${y}l${-12 * u} ${48 * u}`} stroke={KREM} strokeWidth={2 * u} opacity={0.22} />;
    })}
  </svg>
);

const DASAR: Record<Exclude<NamaLatar, 'kantor'>, string> = {
  bukti: 'linear-gradient(170deg, #c9a56c 0%, #b48d55 55%, #6f4a25 100%)',
  digital: 'linear-gradient(180deg, #2a1a0c 0%, #4a2f16 55%, #1d1208 100%)',
  nyata: 'linear-gradient(180deg, #e3c995 0%, #cfa96c 70%, #8a5f31 100%)',
  malam: 'linear-gradient(180deg, #1c1209 0%, #4b2f17 58%, #8a5a2a 100%)',
};

export const Lingkungan: React.FC<{nama: Exclude<NamaLatar, 'kantor'>; benih: string; i: number; mulai: number}> = ({nama, benih, i, mulai}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  const g = mulai + f;
  const geser = Math.sin(g / 95) * 12 * u;
  const prop = {w, h, u, g, benih};
  return (
    <AbsoluteFill style={{background: DASAR[nama]}}>
      {/* jauh + tengah: bergerak paralaks, sedikit diredupkan agar isi menonjol (blur membuat render jauh lebih lambat) */}
      <AbsoluteFill style={{translate: `${geser}px ${geser * 0.35}px`, scale: '1.04', opacity: 0.88}}>
        {nama === 'bukti' ? <Bukti {...prop} /> : nama === 'digital' ? <Digital {...prop} /> : nama === 'nyata' ? <Nyata {...prop} balik={i % 2 === 1} /> : <Malam {...prop} />}
      </AbsoluteFill>
      {/* cahaya lampu dan partikel depan */}
      <AbsoluteFill style={{background: `radial-gradient(circle ${w * 0.75}px at ${w * (i % 2 ? 0.78 : 0.22)}px ${h * 0.1}px, rgba(255,226,160,.3), transparent 70%)`}} />
      <AbsoluteFill style={{translate: `${-geser * 2.2}px 0px`}}>
        {Array.from({length: 7}, (_, k) => {
          const d = (26 + random(`${benih}d${k}`) * 40) * u;
          return <div key={k} style={{position: 'absolute', left: random(`${benih}px${k}`) * w, top: (random(`${benih}py${k}`) * h + h - g * 0.35 * u) % h, width: d, height: d, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,226,150,.45), rgba(255,226,150,0))'}} />;
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{backgroundImage: BUTIR, opacity: 0.14}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 110% 90% at 50% 45%, transparent 55%, rgba(30,16,4,.45))'}} />
    </AbsoluteFill>
  );
};
