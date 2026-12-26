// Ornamen khas tiap mode, hanya di tepi layar agar tidak menimpa teks.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';

const bintang = (cx: number, cy: number, r: number) => Array.from({length: 16}, (_, i) => {
  const a = (i * Math.PI) / 8, k = i % 2 ? r * 0.55 : r;
  return `${cx + Math.cos(a) * k},${cy + Math.sin(a) * k}`;
}).join(' ');

export const GayaMode: React.FC = () => {
  const {width: W, height: H} = useVideoConfig();
  const u = Math.min(W, H) / 1080;
  const mode = (p as any).mode;
  const f = useCurrentFrame();  // sampul = frame 0: semua ornamen sudah utuh
  const sudut: [number, number, number, number][] = [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]];
  const svg = (isi: React.ReactNode) => <AbsoluteFill style={{pointerEvents: 'none'}}><svg width={W} height={H}>{isi}</svg></AbsoluteFill>;
  const rona = (bg: string) => <AbsoluteFill style={{pointerEvents: 'none', background: bg, mixBlendMode: 'multiply'}} />;
  if (mode === 'investigasi') return svg(<>
    <defs><pattern id="pita" width={44 * u} height={44 * u} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${(f * 1.2 * u) % (62.2 * u)}) rotate(45)`}>
      <rect width={44 * u} height={44 * u} fill="#e9b320" /><rect width={22 * u} height={44 * u} fill="#1a1714" /></pattern></defs>
    <rect width={28 * u} height={H} fill="url(#pita)" /><rect x={W - 28 * u} width={28 * u} height={H} fill="url(#pita)" />
    {sudut.map(([x, y, sx, sy], i) => <path key={i} d={`M${x} ${y}h${sx * 100 * u}L${x} ${y + sy * 100 * u}Z`} fill="#8e1b12" />)}
  </>);
  if (mode === 'tutorial') return <>{rona(`repeating-linear-gradient(0deg, rgba(31,95,153,.13) 0 ${2 * u}px, transparent ${2 * u}px ${54 * u}px), repeating-linear-gradient(90deg, rgba(31,95,153,.13) 0 ${2 * u}px, transparent ${2 * u}px ${54 * u}px)`)}
    {svg(<>{sudut.map(([x, y, sx, sy], i) => <path key={i} d={`M${x + sx * 18 * u} ${y + sy * 130 * u}V${y + sy * 18 * u}H${x + sx * 130 * u}`} fill="none" stroke="#1f5f99" strokeWidth={14 * u} />)}
      <rect x={8 * u} y={H * 0.2 + ((f * 5 * u) % (H * 0.6))} width={12 * u} height={90 * u} rx={6 * u} fill="#1f5f99" /></>)}</>;
  if (mode === 'edukasi') return <>{rona('rgba(214,232,200,.28)')}
    {svg(<>
      <rect x={14 * u} y={14 * u} width={W - 28 * u} height={H - 28 * u} fill="none" stroke="#1f6b4f" strokeWidth={10 * u} />
      {sudut.map(([x, y, sx, sy], i) => <g key={i}><polygon points={bintang(x + sx * 48 * u, y + sy * 48 * u, 44 * u)} fill="#1f6b4f" transform={`rotate(${f * 0.5} ${x + sx * 48 * u} ${y + sy * 48 * u})`} /><circle cx={x + sx * 48 * u} cy={y + sy * 48 * u} r={13 * u} fill="#d9b24a" /></g>)}
    </>)}</>;
  if (mode === 'hikmah') return <>{rona(`radial-gradient(ellipse at 50% 0%, rgba(255,236,180,.1) 0%, rgba(232,190,120,.34) 100%)`)}
    {svg(<>
      {[0, 1].map((i) => <rect key={i} x={(18 + i * 14) * u} y={(18 + i * 14) * u} width={W - (36 + i * 28) * u} height={H - (36 + i * 28) * u} rx={(60 - i * 12) * u} fill="none" stroke="#8a5a12" strokeWidth={(5 - i * 3) * u} />)}
      {[70 * u, W - 70 * u].map((x, i) => <g key={i} stroke="#8a5a12" strokeWidth={4 * u} transform={`rotate(${Math.sin(f / 22 + i * 2) * 4} ${x} 0)`}><path d={`M${x} 0V${60 * u}`} /><path d={`M${x} ${60 * u}l${24 * u} ${30 * u}l${-10 * u} ${46 * u}h${-28 * u}l${-10 * u} ${-46 * u}Z`} fill="#f2c35b" /></g>)}
    </>)}</>;
  if (mode === 'promosi') return svg(<>
    <rect x={14 * u} y={14 * u} width={W - 28 * u} height={H - 28 * u} rx={28 * u} fill="none" stroke="#c2410c" strokeWidth={8 * u} strokeDasharray={`${34 * u} ${18 * u}`} strokeDashoffset={-f * 1.5 * u} />
    {Array.from({length: Math.floor((W - 200 * u) / (24 * u))}, (_, i) => <rect key={i} x={100 * u + i * 24 * u} y={H - (i % 5 ? 36 : 52) * u} width={4 * u} height={(i % 5 ? 18 : 34) * u} fill="#c2410c" />)}
  </>);
  return null;
};
