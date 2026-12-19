// Variasi latar brand SHERLOCOMP: satu identitas (kertas/tinta/emas), suasana berbeda tiap video.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {Tema} from './tema';
import {GAMBAR} from './ilustrasi';

import {BUTIR} from './tekstur';

export const Latar: React.FC<{t: Tema; motif: string; benih: string}> = ({t, motif, benih}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const benda = ['sidik', 'kaca', 'tanya', 'jam', 'lampu', 'kunci'];
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at ${50 + Math.sin(f / 90) * 18}% ${40 + Math.cos(f / 110) * 12}%, ${t.latar}, ${t.latar2})`}}>
      <svg width={width} height={height} style={{position: 'absolute'}}>
        {motif === 'siang' ? <Siang f={f} w={width} h={height} benih={benih} /> : null}
        {motif === 'pastel' ? <Pastel f={f} w={width} h={height} benih={benih} /> : null}
        {motif === 'london' || motif === 'hujan' ? <London f={f} w={width} h={height} warna={t.teks} benih={benih} /> : null}
        {motif === 'hujan' ? Array.from({length: 90}, (_, i) => { const x = random(`hx${i}`) * width; const y = (random(`hy${i}`) * height + f * (28 + random(`hv${i}`) * 16) * u) % height; return <path key={i} d={`M${x} ${y}l${-9 * u} ${44 * u}`} stroke={t.teks} strokeWidth={2 * u} opacity={0.18} />; }) : null}
        {motif === 'hujan' ? Array.from({length: 24}, (_, i) => { const g = ((f + i * 7) % 18) / 18; return <ellipse key={i} cx={random(`p${i}${Math.floor((f + i * 7) / 18)}`) * width} cy={height * (0.93 + random(`q${i}`) * 0.07)} rx={(4 + g * 26) * u} ry={(1 + g * 7) * u} fill="none" stroke={t.teks} strokeWidth={2 * u} opacity={0.3 * (1 - g)} />; }) : null}
        {motif === 'meja' ? Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${(i + 0.5) * height / 14} C${width * 0.3} ${(i + 0.3 + random(`s${i}`) * 0.5) * height / 14} ${width * 0.7} ${(i + 0.7 - random(`r${i}`) * 0.5) * height / 14} ${width} ${(i + 0.5) * height / 14}`} fill="none" stroke={t.teks} strokeWidth={3 * u} opacity={0.07} />) : null}
        {motif === 'meja' ? (
          <g>
            <circle cx={width * 0.86} cy={height * 0.09} r={92 * u} fill="none" stroke="#2a150a" strokeWidth={9 * u} opacity={0.35} />
            <circle cx={width * 0.88} cy={height * 0.096} r={88 * u} fill="none" stroke="#2a150a" strokeWidth={3 * u} opacity={0.25} />
            {[[0.02, 0.05, -12], [0.03, 0.88, 6]].map(([x, y, s], i) => (
              <g key={i} transform={`translate(${width * x} ${height * y}) rotate(${s}) scale(${u})`}>
                <path d="M0 0 H230 V150 L200 180 H0Z" fill="#f1e6c8" opacity={0.3} />
                <path d="M24 44 H190 M24 74 H170 M24 104 H198 M24 134 H130" stroke="#3a2a18" strokeWidth={5} opacity={0.28} />
                <circle cx={115} cy={8} r={14} fill="#a8231c" opacity={0.75} />
              </g>
            ))}
          </g>
        ) : null}
        {motif === 'kisi' ? Array.from({length: Math.ceil(height / (90 * u)) + 1}, (_, i) => <path key={i} d={`M0 ${i * 90 * u + (f % 90) * u}H${width}`} stroke={t.teks} opacity={0.08} />) : null}
        {motif === 'kisi' ? Array.from({length: Math.ceil(width / (90 * u))}, (_, i) => <path key={i} d={`M${i * 90 * u} 0V${height}`} stroke={t.teks} opacity={0.08} />) : null}
        {motif === 'biner' ? Array.from({length: 26}, (_, i) => <text key={i} x={random(`${benih}x${i}`) * width} y={(random(`${benih}y${i}`) * height + f * (0.5 + random(`v${i}`))) % height} fill={t.teks} opacity={0.11} fontSize={34 * u} fontFamily="monospace">{random(`b${i}`) > 0.5 ? '10110' : '01001'}</text>) : null}
        {motif === 'kota' ? <path fill={t.teks} opacity={0.12} d={`M0 ${height} V${height * 0.86} H${width * 0.16} V${height * 0.8} H${width * 0.28} V${height * 0.87} H${width * 0.62} V${height * 0.7} L${width * 0.67} ${height * 0.65} L${width * 0.72} ${height * 0.7} V${height * 0.84} H${width * 0.86} V${height * 0.78} H${width} V${height} Z`} /> : null}
        {motif === 'bukti' || motif === 'kota' || motif === 'kisi' ? benda.map((n, i) => (
          <g key={n} transform={`translate(${(i % 2 ? 0.84 : 0.03) * width} ${(0.03 + Math.floor(i / 2) * 0.33) * height + Math.sin(f / 40 + i) * 14 * u}) rotate(${random(benih + n) * 40 - 20}) scale(${1.4 * u})`}>
            <path d={GAMBAR[n]} fill="none" stroke={t.teks} strokeWidth={4} opacity={0.11} strokeLinecap="round" />
          </g>
        )) : null}
      </svg>
      <AbsoluteFill style={{backgroundImage: BUTIR, opacity: 0.5, mixBlendMode: 'overlay'}} />
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${220 * u}px rgba(0,0,0,0.28)`}} />
    </AbsoluteFill>
  );
};

// Kota London berlapis: langit berbintang dan bulan, atap bercerobong, jendela menyala, menara jam
// yang berdetak, jalan batu, lampu gas, dan kabut. Lapisan dekat bergeser lebih cepat.
const London: React.FC<{f: number; w: number; h: number; warna: string; benih: string}> = ({f, w, h, warna, benih}) => {
  const u = Math.min(w, h) / 1080;
  const r = (k: string) => random(benih + k);
  const lapis = (n: number, dasar: number, tinggi: number, opasitas: number, laju: number, nyala: number) => {
    const isi: React.ReactNode[] = [];
    let x = -w * 0.15;
    for (let i = 0; x < w * 1.25; i++) {
      const l = (80 + r(`${n}l${i}`) * 110) * u, y = h * (dasar - r(`${n}t${i}`) * tinggi), atap = Math.floor(r(`${n}a${i}`) * 3);
      const puncak = atap === 0 ? `V${y} L${x + l / 2} ${y - 55 * u} L${x + l} ${y}` : atap === 1 ? `V${y} L${x + 18 * u} ${y - 30 * u} H${x + l - 18 * u} L${x + l} ${y}` : `V${y} H${x + l}`;
      isi.push(<path key={`b${i}`} d={`M${x} ${h} ${puncak} V${h}Z`} fill={warna} opacity={opasitas} />);
      const cx = x + l * (0.2 + r(`${n}c${i}`) * 0.5);
      isi.push(<path key={`c${i}`} d={`M${cx} ${y - 8 * u} v${-42 * u} h${20 * u} v${42 * u} M${cx - 4 * u} ${y - 50 * u} h${28 * u} v${-8 * u} h${-28 * u}Z`} fill={warna} opacity={opasitas} />);
      if (n === 2 && r(`${n}s${i}`) > 0.6) [0, 1, 2].map((j) => { const g = ((f * 0.6 + j * 40 + i * 17) % 120) / 120; isi.push(<circle key={`s${i}${j}`} cx={cx + 10 * u + g * 60 * u} cy={y - 60 * u - g * 120 * u} r={(8 + g * 26) * u} fill={warna} opacity={0.09 * (1 - g)} />); });
      for (let bx = x + 16 * u, k = 0; bx < x + l - 30 * u; bx += 36 * u, k++) for (let by = y + 24 * u, m = 0; m < 3; by += 52 * u, m++) {
        const hidup = r(`${n}w${i}-${k}-${m}`) < nyala;
        isi.push(<path key={`w${i}-${k}-${m}`} d={`M${bx} ${by + 28 * u} V${by + 7 * u} Q${bx + 8 * u} ${by - 4 * u} ${bx + 16 * u} ${by + 7 * u} V${by + 28 * u}Z`} fill={hidup ? '#ffd977' : '#000'} opacity={hidup ? 0.5 + 0.12 * Math.sin(f / 13 + i + k) : 0.22} />);
      }
      x += l;
    }
    return <g transform={`translate(${-f * laju * u} 0)`}>{isi}</g>;
  };
  const mx = w * 0.075, my = h * 0.6;
  return (
    <>
      {Array.from({length: 60}, (_, i) => <circle key={i} cx={r(`bx${i}`) * w} cy={r(`by${i}`) * h * 0.55} r={(1 + r(`br${i}`) * 2.2) * u} fill="#fff" opacity={0.12 + 0.22 * Math.abs(Math.sin(f / 22 + i))} />)}
      <circle cx={w * 0.84} cy={h * 0.085} r={96 * u} fill="#fdf0c4" opacity={0.07} />
      <circle cx={w * 0.84} cy={h * 0.085} r={52 * u} fill="#fdf0c4" opacity={0.5} />
      {[[-16, -10, 11], [14, 8, 15], [-6, 20, 7]].map(([x, y, rr], i) => <circle key={i} cx={w * 0.84 + x * u} cy={h * 0.085 + y * u} r={rr * u} fill="#8a7f5e" opacity={0.28} />)}
      {lapis(1, 0.82, 0.1, 0.09, 0.08, 0.07)}
      <g transform={`translate(${mx - f * 0.08 * u} ${my})`}>
        <path d={`M${-52 * u} ${h} V0 H${52 * u} V${h}Z M${-64 * u} 0 H${64 * u} V${-24 * u} H${-64 * u}Z M${-46 * u} ${-24 * u} V${-130 * u} H${46 * u} V${-24 * u}Z M${-56 * u} ${-130 * u} L0 ${-250 * u} L${56 * u} ${-130 * u}Z M${-3 * u} ${-250 * u} v${-46 * u} h${6 * u} v${46 * u}Z`} fill={warna} opacity={0.17} />
        <circle cy={-77 * u} r={36 * u} fill="#ffe9a8" opacity={0.42} stroke="#8a6a20" strokeWidth={5 * u} />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${-109 * u}v${7 * u}`} transform={`rotate(${i * 30} 0 ${-77 * u})`} stroke="#3a2c10" strokeWidth={3 * u} />)}
        <path d={`M0 ${-77 * u}v${-26 * u}`} transform={`rotate(${f * 1.2} 0 ${-77 * u})`} stroke="#3a2c10" strokeWidth={4 * u} />
        <path d={`M0 ${-77 * u}h${18 * u}`} transform={`rotate(${f * 0.1} 0 ${-77 * u})`} stroke="#3a2c10" strokeWidth={5 * u} />
      </g>
      {lapis(2, 0.9, 0.08, 0.15, 0.2, 0.16)}
      <path d={`M0 ${h * 0.935} H${w} V${h} H0Z`} fill="#000" opacity={0.28} />
      {Array.from({length: 5}, (_, m) => Array.from({length: Math.ceil(w / (74 * u)) + 1}, (_, k) => <rect key={`${m}-${k}`} x={k * 74 * u - (m % 2) * 37 * u} y={h * 0.94 + m * 24 * u} width={66 * u} height={18 * u} rx={8 * u} fill={warna} opacity={0.05 + r(`k${m}-${k}`) * 0.07} />))}
      {[0.07, 0.92].map((p, i) => {
        const t = (-300) * u, nyala = 1 + Math.sin(f / 7 + i * 2) * 0.06;
        return (
          <g key={i} transform={`translate(${w * p} ${h * 0.965})`}>
            <path d={`M${t * 0.18} ${t - 4 * u} L${-t * 0.6} 0 H${t * 0.6}Z`} fill="#ffd86b" opacity={0.07 * nyala} />
            <circle cy={t - 26 * u} r={86 * u * nyala} fill="#ffd86b" opacity={0.14} />
            <path d={`M${-22 * u} 0 H${22 * u} L${12 * u} ${-24 * u} H${7 * u} L${5 * u} ${t} H${-5 * u} L${-7 * u} ${-24 * u} H${-12 * u}Z M${-34 * u} ${t + 44 * u} h${68 * u} v${6 * u} h${-68 * u}Z`} fill="#0c0d10" opacity={0.85} />
            <path d={`M${-20 * u} ${t} L${-28 * u} ${t - 48 * u} H${28 * u} L${20 * u} ${t}Z`} fill="#ffe6a0" opacity={0.92} />
            <path d={`M${-20 * u} ${t} L${-28 * u} ${t - 48 * u} H${28 * u} L${20 * u} ${t}Z M0 ${t} V${t - 48 * u} M${-36 * u} ${t - 48 * u} H${36 * u} L0 ${t - 78 * u}Z M0 ${t - 78 * u} v${-14 * u}`} fill="none" stroke="#0c0d10" strokeWidth={5 * u} strokeLinejoin="round" />
          </g>
        );
      })}
      {[0.88, 0.94, 0.99].map((p, i) => <ellipse key={i} cx={w * 0.5 + Math.sin(f / 70 + i * 3) * w * 0.25} cy={h * p} rx={w * 0.7} ry={h * 0.03} fill="url(#kabut)" />)}
      <defs><radialGradient id="kabut"><stop offset="0" stopColor="#fff" stopOpacity="0.13" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
    </>
  );
};

// London siang yang cerah: langit biru muda, matahari, awan berarak, atap warna-warni, menara jam, jalan terang.
const Siang: React.FC<{f: number; w: number; h: number; benih: string}> = ({f, w, h, benih}) => {
  const u = Math.min(w, h) / 1080;
  const r = (k: string) => random(benih + k);
  const WARNA = ['#e9c9a6', '#d9a98c', '#f0dcb4', '#c9b8d4', '#b9d3c9', '#e7b9a5'];
  const lapis = (n: number, dasar: number, tinggi: number, pudar: number, laju: number) => {
    const isi: React.ReactNode[] = [];
    let x = -w * 0.15;
    for (let i = 0; x < w * 1.25; i++) {
      const l = (84 + r(`${n}l${i}`) * 110) * u, y = h * (dasar - r(`${n}t${i}`) * tinggi), atap = Math.floor(r(`${n}a${i}`) * 3);
      const warna = WARNA[Math.floor(r(`${n}k${i}`) * WARNA.length)];
      const puncak = atap === 0 ? `V${y} L${x + l / 2} ${y - 52 * u} L${x + l} ${y}` : atap === 1 ? `V${y} L${x + 16 * u} ${y - 26 * u} H${x + l - 16 * u} L${x + l} ${y}` : `V${y} H${x + l}`;
      isi.push(<path key={`b${i}`} d={`M${x} ${h} ${puncak} V${h}Z`} fill={warna} stroke="#fff" strokeOpacity={0.5} strokeWidth={2 * u} opacity={pudar} />);
      isi.push(<path key={`s${i}`} d={`M${x + l} ${y} V${h} H${x + l - l * 0.12} V${y}Z`} fill="#000" opacity={0.06} />);
      const cx = x + l * (0.2 + r(`${n}c${i}`) * 0.5);
      isi.push(<path key={`c${i}`} d={`M${cx} ${y - 6 * u} v${-40 * u} h${20 * u} v${40 * u}M${cx - 4 * u} ${y - 46 * u} h${28 * u} v${-8 * u} h${-28 * u}Z`} fill="#b97a5a" opacity={pudar} />);
      for (let bx = x + 14 * u, k = 0; bx < x + l - 30 * u; bx += 36 * u, k++) for (let by = y + 22 * u, m = 0; m < 3; by += 50 * u, m++) {
        isi.push(<path key={`w${i}-${k}-${m}`} d={`M${bx} ${by + 28 * u} V${by + 7 * u} Q${bx + 8 * u} ${by - 4 * u} ${bx + 16 * u} ${by + 7 * u} V${by + 28 * u}Z`} fill="#8fb8d8" stroke="#fff" strokeWidth={2 * u} opacity={pudar} />);
      }
      x += l;
    }
    return <g transform={`translate(${-f * laju * u} 0)`}>{isi}</g>;
  };
  const mx = w * 0.075, my = h * 0.6;
  return (
    <>
      <circle cx={w * 0.84} cy={h * 0.09} r={150 * u} fill="#fff6c8" opacity={0.35} />
      <circle cx={w * 0.84} cy={h * 0.09} r={96 * u} fill="#fff1a8" opacity={0.6} />
      <circle cx={w * 0.84} cy={h * 0.09} r={58 * u} fill="#ffd84a" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${w * 0.84} ${h * 0.09 - 74 * u} v${-26 * u}`} transform={`rotate(${i * 30 + f * 0.4} ${w * 0.84} ${h * 0.09})`} stroke="#ffd84a" strokeWidth={6 * u} strokeLinecap="round" opacity={0.7} />)}
      {[0.14, 0.3, 0.22].map((p, i) => {
        const x = ((i * 0.37 * w + f * (0.5 + i * 0.25) * u) % (w * 1.5)) - w * 0.25;
        return <g key={i} transform={`translate(${x} ${h * p}) scale(${(0.9 + i * 0.25) * u})`} opacity={0.92}><ellipse cx={0} cy={0} rx={110} ry={34} fill="#fff" /><ellipse cx={-50} cy={-22} rx={58} ry={38} fill="#fff" /><ellipse cx={30} cy={-34} rx={70} ry={44} fill="#fff" /><ellipse cx={0} cy={22} rx={110} ry={12} fill="#cfe3f2" opacity={0.6} /></g>;
      })}
      {lapis(1, 0.84, 0.1, 0.55, 0.08)}
      <g transform={`translate(${mx - f * 0.08 * u} ${my})`}>
        <path d={`M${-52 * u} ${h} V0 H${52 * u} V${h}Z M${-64 * u} 0 H${64 * u} V${-24 * u} H${-64 * u}Z M${-46 * u} ${-24 * u} V${-130 * u} H${46 * u} V${-24 * u}Z M${-56 * u} ${-130 * u} L0 ${-250 * u} L${56 * u} ${-130 * u}Z M${-3 * u} ${-250 * u} v${-46 * u} h${6 * u} v${46 * u}Z`} fill="#c8b79a" stroke="#fff" strokeWidth={3 * u} opacity={0.9} />
        <circle cy={-77 * u} r={36 * u} fill="#fffdf2" stroke="#8a6a20" strokeWidth={6 * u} />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${-109 * u}v${7 * u}`} transform={`rotate(${i * 30} 0 ${-77 * u})`} stroke="#3a2c10" strokeWidth={3 * u} />)}
        <path d={`M0 ${-77 * u}v${-26 * u}`} transform={`rotate(${f * 1.2} 0 ${-77 * u})`} stroke="#3a2c10" strokeWidth={4 * u} />
        <path d={`M0 ${-77 * u}h${18 * u}`} transform={`rotate(${f * 0.1} 0 ${-77 * u})`} stroke="#3a2c10" strokeWidth={5 * u} />
      </g>
      {lapis(2, 0.92, 0.08, 0.85, 0.2)}
      <path d={`M0 ${h * 0.935} H${w} V${h} H0Z`} fill="#e6d8bd" />
      {Array.from({length: 5}, (_, m) => Array.from({length: Math.ceil(w / (74 * u)) + 1}, (_, k) => <rect key={`${m}-${k}`} x={k * 74 * u - (m % 2) * 37 * u} y={h * 0.94 + m * 24 * u} width={66 * u} height={18 * u} rx={8 * u} fill="#b9a98a" opacity={0.25 + r(`k${m}-${k}`) * 0.2} />))}
      {[0.07, 0.92].map((p, i) => {
        const t = -300 * u;
        return (
          <g key={i} transform={`translate(${w * p} ${h * 0.965})`}>
            <path d={`M${-22 * u} 0 H${22 * u} L${12 * u} ${-24 * u} H${7 * u} L${5 * u} ${t} H${-5 * u} L${-7 * u} ${-24 * u} H${-12 * u}Z M${-34 * u} ${t + 44 * u} h${68 * u} v${6 * u} h${-68 * u}Z`} fill="#2f3b48" />
            <path d={`M${-20 * u} ${t} L${-28 * u} ${t - 48 * u} H${28 * u} L${20 * u} ${t}Z`} fill="#fff7d6" stroke="#2f3b48" strokeWidth={5 * u} strokeLinejoin="round" />
            <path d={`M0 ${t} V${t - 48 * u} M${-36 * u} ${t - 48 * u} H${36 * u} L0 ${t - 78 * u}Z M0 ${t - 78 * u} v${-14 * u}`} fill="none" stroke="#2f3b48" strokeWidth={5 * u} strokeLinejoin="round" />
          </g>
        );
      })}
    </>
  );
};

// Pastel ceria: gelembung dan bentuk lembut melayang, cocok untuk topik ringan dan anak-anak.
const Pastel: React.FC<{f: number; w: number; h: number; benih: string}> = ({f, w, h, benih}) => {
  const u = Math.min(w, h) / 1080;
  const W = ['#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#ffc6ff', '#ffadad'];
  return (
    <>
      {Array.from({length: 22}, (_, i) => {
        const x = random(`${benih}px${i}`) * w, rr = (24 + random(`${benih}pr${i}`) * 80) * u, laju = 0.2 + random(`${benih}pv${i}`) * 0.5;
        const y = h - ((random(`${benih}py${i}`) * h * 1.3 + f * laju * 1.6 * u) % (h * 1.3)) + rr;
        const bentuk = i % 3;
        const warna = W[i % W.length];
        return bentuk === 0 ? <circle key={i} cx={x + Math.sin(f / 40 + i) * 14 * u} cy={y} r={rr} fill={warna} opacity={0.55} />
          : bentuk === 1 ? <rect key={i} x={x - rr} y={y - rr} width={rr * 2} height={rr * 2} rx={rr * 0.35} fill={warna} opacity={0.5} transform={`rotate(${f * 0.6 + i * 30} ${x} ${y})`} />
          : <path key={i} d={`M${x} ${y - rr} l${rr * 0.3} ${rr * 0.7} l${rr * 0.7} ${rr * 0.3} l${-rr * 0.7} ${rr * 0.3} l${-rr * 0.3} ${rr * 0.7} l${-rr * 0.3} ${-rr * 0.7} l${-rr * 0.7} ${-rr * 0.3} l${rr * 0.7} ${-rr * 0.3}Z`} fill={warna} opacity={0.7} />;
      })}
      <path d={`M0 ${h * 0.93} Q${w * 0.25} ${h * 0.89} ${w * 0.5} ${h * 0.93} T${w} ${h * 0.92} V${h} H0Z`} fill="#c9ecd6" opacity={0.8} />
      <path d={`M0 ${h * 0.96} Q${w * 0.3} ${h * 0.93} ${w * 0.6} ${h * 0.96} T${w} ${h * 0.95} V${h} H0Z`} fill="#a8dcc0" opacity={0.9} />
    </>
  );
};
