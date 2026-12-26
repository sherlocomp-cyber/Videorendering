// Latar hidup di atas kertas: siluet kota bergaris tinta, menara jam berputar, kabut hanyut,
// cahaya lampu yang berayun, dan jejak sepatu. Sengaja tipis agar tidak merebut fokus.
// Latar bergeser berlapis (paralaks) memakai waktu video (mulai + frame), jadi bersambung antaradegan.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';

const TINTA = '#1a1714';
// ulang: posisi x yang terus berputar pada lintasan sepanjang `panjang`
const ulang = (x: number, panjang: number) => ((x % panjang) + panjang) % panjang;

export const Suasana: React.FC<{benih: string; i: number; mulai: number}> = ({benih, i, mulai}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  const dasar = h - 44 * u;
  const g = mulai + f;  // frame video, bukan frame adegan
  const menara = ulang(w * 0.82 - g * 1.1 * u, w * 1.5) - w * 0.2;
  // satu lapis deretan gedung; laju dalam px per frame pada lebar 1080
  const kota = (nama: string, laju: number, lebar: number, rendah: number, tinggi: number, opacity: number) => {
    const jarak = lebar * 0.92, n = Math.ceil(w / jarak) + 3;
    return (
      <g fill={TINTA} opacity={opacity}>
        {Array.from({length: n}, (_, k) => {
          const x = ulang(k * jarak - g * laju * u, n * jarak) - lebar * 1.5, t = (rendah + random(`${nama}${k}`) * tinggi) * u;
          return (
            <g key={k}>
              <path d={`M${x} ${dasar}V${dasar - t}L${x + lebar / 2} ${dasar - t - 46 * u}L${x + lebar} ${dasar - t}V${dasar}Z`} />
              <rect x={x + lebar * 0.68} y={dasar - t - 62 * u} width={16 * u} height={50 * u} />
            </g>
          );
        })}
      </g>
    );
  };
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={w} height={h}>
        <defs>
          <radialGradient id={`lampu-${benih}`}><stop offset="0" stopColor="#ffffff" stopOpacity="0.5" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
          <radialGradient id={`kabut-${benih}`}><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx={w * 0.5 + Math.sin(g / 38) * w * 0.24} cy={h * 0.3} rx={w * 0.55} ry={h * 0.26} fill={`url(#lampu-${benih})`} />
        {kota('jauh', 0.45, w / 9, 210, 230, 0.055)}
        <path fill={TINTA} opacity={0.11} d={`M${menara - 52 * u} ${dasar}V${dasar - 430 * u}L${menara} ${dasar - 560 * u}L${menara + 52 * u} ${dasar - 430 * u}V${dasar}Z`} />
        <g stroke={TINTA} strokeWidth={5 * u} fill="#f0ede6" opacity={0.42}>
          <circle cx={menara} cy={dasar - 370 * u} r={38 * u} />
          <path d={`M${menara} ${dasar - 370 * u}l${Math.sin(f / 14) * 30 * u} ${-Math.cos(f / 14) * 30 * u}M${menara} ${dasar - 370 * u}l${Math.sin(f / 80 + 2) * 20 * u} ${-Math.cos(f / 80 + 2) * 20 * u}`} strokeLinecap="round" />
        </g>
        {kota('dekat', 1.3, w / 12, 100, 190, 0.11)}
        {[0, 1, 2, 3].map((k) => {
          const x = ((random(`${benih}k${k}`) * w + g * (1.2 + k * 0.5) * u) % (w * 1.6)) - w * 0.3;
          return <ellipse key={k} cx={x} cy={dasar - (40 + k * 50) * u} rx={(300 + k * 40) * u} ry={(60 + k * 8) * u} fill={`url(#kabut-${benih})`} />;
        })}
        {Array.from({length: 9}, (_, k) => {
          const umur = f - k * 7;
          if (umur < 0) return null;
          const x = (i % 2 ? w * 0.9 : w * 0.1) + (i % 2 ? -1 : 1) * k * 74 * u, y = h * 0.975 - (k % 2) * 26 * u;
          return (
            <g key={k} transform={`translate(${x} ${y}) rotate(${i % 2 ? -90 : 90}) scale(${u})`} fill={TINTA} opacity={Math.max(0, 0.3 - umur / 320)}>
              <ellipse cx={0} cy={-9} rx={10} ry={17} /><ellipse cx={0} cy={18} rx={7} ry={8} />
            </g>
          );
        })}
        {Array.from({length: 18}, (_, k) => (
          <circle key={k} cx={(random(`${benih}x${k}`) * w + Math.sin(f / 30 + k) * 26 * u)} cy={((random(`${benih}y${k}`) * h - f * (0.6 + random(`${benih}v${k}`)) * u) % h + h) % h} r={(2 + random(`${benih}r${k}`) * 3) * u} fill="#77726a" opacity={0.3} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
