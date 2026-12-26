// Benda bukti berwarna, gaya ukiran: garis tinta, gradasi logam/kulit/kayu, arsiran, jahitan, kilau.
// Pakai: {"benda":"kaca"} pada adegan atau thumbnail. Tambah benda baru: SVG kotak 0-200.
import React from 'react';
import {BendaFoto, FOTO_BENDA} from './fotoTokoh';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

const I = '#231d15', K = '#f3ead4', M = '#a8231c';
const E = 'url(#emas)', E2 = '#8f6718', C = 'url(#kulit)', C2 = '#5c3a22', B = 'url(#baja)';
const s = {stroke: I, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const h = {...s, strokeWidth: 2, fill: 'none'};
const jahit = {fill: 'none', stroke: '#e8cf9a', strokeWidth: 2, strokeDasharray: '5 5'};
const Arsir = ({d}: {d: string}) => <path d={d} fill="url(#arsir)" opacity={0.4} />;
const Kilau = ({d, w = 6}: {d: string; w?: number}) => <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinecap="round" opacity={0.75} />;
const Paku: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 4}) => <g><circle cx={x} cy={y} r={r} fill={E} {...s} strokeWidth={2} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill="#fff6cf" /></g>;

const BENDA: Record<string, React.ReactNode> = {
  kaca: (<>
    <path d="M122 122 L140 112 L188 164 Q192 180 176 188 Q166 190 160 182 Z" fill={C} {...s} />
    <Arsir d="M140 138 L188 164 Q192 180 176 188 Q166 190 160 182 Z" />
    <path d="M138 140 L152 128 M148 152 L162 140 M158 164 L172 152 M168 176 L182 164" {...h} />
    <circle cx="82" cy="82" r="70" fill={E} {...s} /><circle cx="82" cy="82" r="63" {...h} /><circle cx="82" cy="82" r="54" fill="#cfe3e6" fillOpacity="0.5" {...s} />
    {Array.from({length: 24}, (_, i) => <path key={i} d="M82 16 v4" transform={`rotate(${i * 15} 82 82)`} {...h} />)}
    <Kilau d="M46 70 Q54 42 86 38" w={10} /><Kilau d="M110 114 Q120 106 124 94" w={4} />
    <path d="M118 118 L134 134" stroke={E2} strokeWidth="20" /><path d="M121 131 L131 121 M127 137 L137 127" {...h} />
  </>),
  topi: (<>
    <path d="M36 128 C36 70 68 44 100 44 C132 44 164 70 164 128 Z" fill={C} {...s} />
    <path d="M36 128 C36 70 68 44 100 44 C132 44 164 70 164 128 Z" fill="url(#kotak)" />
    <Arsir d="M100 44 C132 44 164 70 164 128 L100 128 Z" />
    <path d="M36 128 C20 130 8 142 12 154 C34 146 54 142 70 130 Z M164 128 C180 130 192 142 188 154 C166 146 146 142 130 130 Z" fill={C2} {...s} />
    <path d="M36 118 C80 104 120 104 164 118 V130 C120 118 80 118 36 130Z" fill={C2} {...s} strokeWidth={3} />
    <path d="M100 44 V112 M68 56 C58 74 58 96 60 112 M132 56 C142 74 142 96 140 112" {...h} />
    <path d="M106 48 V110 M22 148 C40 142 52 138 62 130 M178 148 C160 142 148 138 138 130" {...jahit} />
    <path d="M100 44 C84 24 72 36 88 46 M100 44 C116 24 128 36 112 46" fill={C2} {...s} /><Paku x={100} y={45} r={6} />
    <Kilau d="M56 82 Q68 62 86 56" />
  </>),
  pipa: (<>
    <path d="M14 62 L30 52 C70 78 76 120 108 124 V100 H166 V132 C166 176 106 184 84 152 C64 122 48 78 14 76 Z" fill={C} {...s} />
    <Arsir d="M108 140 H166 C166 176 106 184 84 152 Z" />
    <path d="M118 116 C112 132 122 150 134 156 M140 112 C134 130 142 148 156 152 M70 100 C76 112 84 124 92 130" {...h} opacity={0.6} />
    <path d="M32 54 L24 68 M42 62 L32 78" stroke={E} strokeWidth="7" />
    <path d="M104 100 H170 V86 H104 Z" fill={E} {...s} /><ellipse cx="137" cy="86" rx="28" ry="6" fill="#3a2416" {...s} strokeWidth={3} />
    <path d="M138 74 C118 58 164 44 140 20 M150 76 C164 62 142 52 162 34" fill="none" stroke="#cfccc2" strokeWidth="6" strokeLinecap="round" opacity={0.8} />
    <Kilau d="M118 120 Q114 138 126 152" />
  </>),
  lentera: (<>
    <circle cx="100" cy="112" r="92" fill="url(#sinar)" />
    <path d="M72 46 C72 4 128 4 128 46" fill="none" {...s} strokeWidth={8} /><path d="M72 46 C72 4 128 4 128 46" fill="none" stroke={E2} strokeWidth="3" />
    <path d="M70 46 H130 L148 72 H52 Z M56 156 H144 L134 184 H66 Z" fill={E} {...s} />
    <path d="M58 72 H142 L134 156 H66 Z" fill="#ffe9a8" {...s} />
    <path d="M100 140 C72 128 90 104 100 86 C110 104 128 128 100 140 Z" fill="#e8741c" {...s} strokeWidth={3} />
    <path d="M100 136 C88 128 96 116 100 108 C104 116 112 128 100 136Z" fill="#fff1a8" />
    <path d="M80 72 L84 156 M120 72 L116 156 M62 114 H138" {...s} strokeWidth={3} />
    <path d="M84 38 h32 M60 64 H140 M70 176 H130" {...h} />{[66, 134].map((x) => <Paku key={x} x={x} y={59} />)}<Paku x={76} y={170} /><Paku x={124} y={170} />
    <Kilau d="M70 84 L74 140" w={5} />
  </>),
  jamsaku: (<>
    <path d="M96 30 C60 0 14 20 22 66" fill="none" stroke={I} strokeWidth="10" strokeDasharray="13 4" /><path d="M96 30 C60 0 14 20 22 66" fill="none" stroke="#d9a93c" strokeWidth="5" strokeDasharray="13 4" />
    <rect x="100" y="24" width="24" height="22" rx="5" fill={E} {...s} /><path d="M106 26 v18 M112 26 v18 M118 26 v18" {...h} />
    <circle cx="112" cy="114" r="72" fill={E} {...s} /><circle cx="112" cy="114" r="64" {...h} /><circle cx="112" cy="114" r="56" fill={K} {...s} />
    {Array.from({length: 60}, (_, i) => <path key={i} d={i % 5 ? 'M112 62 v4' : 'M112 62 v10'} transform={`rotate(${i * 6} 112 114)`} stroke={I} strokeWidth={i % 5 ? 1.5 : 4} />)}
    {['XII', 'III', 'VI', 'IX'].map((t, i) => <text key={t} x={112 + [0, 33, 0, -33][i]} y={[89, 119, 150, 119][i]} textAnchor="middle" fontSize="15" fontFamily="serif" fontWeight="700" fill={I}>{t}</text>)}
    
    <path d="M112 114 L108 100 L112 76 L116 100Z M112 114 L138 130" fill={I} {...s} /><Paku x={112} y={114} r={6} />
    <Kilau d="M70 100 Q76 74 98 66" w={7} />
  </>),
  segel: (<>
    <path d="M78 140 L60 196 L80 184 L92 196 L104 150Z M122 140 L140 196 L120 184 L108 196 L96 150Z" fill="#7d1812" {...s} />
    <path d="M100 18 C128 14 130 34 152 40 C180 48 164 76 182 96 C196 118 168 130 168 152 C160 180 134 164 114 182 C90 196 80 168 56 170 C26 166 42 138 22 122 C6 98 34 84 32 62 C36 32 66 48 78 28 C84 20 92 18 100 18 Z" fill="url(#lilin)" {...s} />
    <circle cx="100" cy="102" r="56" fill="none" stroke="#6d140f" strokeWidth="8" /><circle cx="100" cy="102" r="46" fill="none" stroke={K} strokeWidth="2" strokeDasharray="2 7" />
    <circle cx="92" cy="94" r="22" fill="none" stroke={K} strokeWidth="8" /><path d="M108 110 L130 132" stroke={K} strokeWidth="11" strokeLinecap="round" />
    <Kilau d="M40 74 Q56 48 86 34" />
  </>),
  berkas: (<>
    <path d="M18 44 H74 L90 62 H182 V172 H18 Z" fill="#b9924f" {...s} />
    <path d="M52 40 H170 V150 H52 Z" fill="#e6d9b8" {...s} /><path d="M42 52 H164 V150 H42 Z" fill={K} {...s} /><path d="M58 70 H148 M58 80 H134" {...h} />
    <path d="M18 88 H182 L174 176 H26 Z" fill="#d3ad68" {...s} /><Arsir d="M100 88 H182 L174 176 H100 Z" />
    <path d="M28 98 H172" {...jahit} stroke="#7a5a28" />
    <rect x="58" y="112" width="84" height="32" fill="none" stroke={M} strokeWidth="5" transform="rotate(-7 100 128)" />
    <text x="100" y="135" textAnchor="middle" fontSize="19" fontWeight="800" fontFamily="monospace" fill={M} transform="rotate(-7 100 128)">RAHASIA</text>
    <path d="M150 34 V92 Q150 104 160 104 Q170 104 170 92 V46 Q170 40 164 40 Q158 40 158 46 V88" fill="none" stroke="#7d8289" strokeWidth="5" strokeLinecap="round" />
  </>),
  surat: (<>
    <path d="M16 48 H184 V156 H16 Z" fill={K} {...s} /><path d="M16 48 L100 116 L184 48" fill="#e6d9b8" {...s} />
    <path d="M16 156 L74 96 M184 156 L126 96" {...s} />
    <path d="M24 56 H176 V148 H24Z" {...jahit} stroke="#b08d4a" />
    <circle cx="100" cy="114" r="24" fill="url(#lilin)" {...s} /><circle cx="100" cy="114" r="14" fill="none" stroke={K} strokeWidth="3" /><path d="M94 114 l5 5 l9 -11" fill="none" stroke={K} strokeWidth="3" />
    <path d="M140 132 h30 M148 142 h22" {...h} />
  </>),
  kunci: (<>
    <circle cx="58" cy="62" r="42" fill={E} {...s} /><circle cx="58" cy="62" r="20" fill={I} {...s} />
    {[0, 90, 180, 270].map((a) => <circle key={a} cx="58" cy="31" r="7" fill={I} transform={`rotate(${a + 45} 58 62)`} />)}
    <path d="M84 90 L100 76 L176 152 L176 176 L158 176 L158 160 L142 160 L142 144 L130 142 Z" fill={E} {...s} />
    <path d="M94 88 L168 162" {...h} /><Kilau d="M28 52 Q36 30 58 28" />
  </>),
  gembok: (<>
    <path d="M58 98 V62 C58 6 142 6 142 62 V98" fill="none" stroke={I} strokeWidth="26" /><path d="M58 98 V62 C58 6 142 6 142 62 V98" fill="none" stroke={B} strokeWidth="17" />
    <rect x="36" y="90" width="128" height="96" rx="16" fill={E} {...s} /><rect x="46" y="100" width="108" height="76" rx="9" {...h} />
    <circle cx="100" cy="130" r="14" fill={I} /><path d="M94 136 L90 164 H110 L106 136Z" fill={I} />
    {[58, 142].map((x) => <g key={x}><Paku x={x} y={112} r={5} /><Paku x={x} y={164} r={5} /></g>)}
    <Kilau d="M46 108 V150" /><Kilau d="M68 50 Q72 30 92 24" w={4} />
  </>),
  ponsel: (<>
    <rect x="52" y="8" width="96" height="184" rx="18" fill="#2c2c31" {...s} /><rect x="60" y="24" width="80" height="148" rx="6" fill="url(#layar)" {...s} strokeWidth={3} />
    <path d="M88 16 h24" stroke="#777" strokeWidth="5" strokeLinecap="round" /><circle cx="100" cy="182" r="5" fill="#777" />
    <path d="M76 74 Q100 54 124 74 M84 86 Q100 72 116 86 M92 98 Q100 92 108 98" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /><circle cx="100" cy="110" r="5" fill="#fff" />
    {[128, 146].map((y) => <rect key={y} x="70" y={y} width="60" height="11" rx="5" fill="#fff" opacity="0.6" />)}
    <Kilau d="M68 32 L68 100" w={4} />
  </>),
  router: (<>
    <path d="M44 118 L30 30 M156 118 L170 30" stroke={I} strokeWidth="16" strokeLinecap="round" /><path d="M44 118 L30 30 M156 118 L170 30" stroke="#55565e" strokeWidth="9" strokeLinecap="round" />
    <path d="M20 118 H180 L188 166 Q188 176 178 176 H22 Q12 176 12 166Z" fill="#3b3c44" {...s} /><path d="M32 106 H168 L180 118 H20Z" fill="#55565e" {...s} />
    {[44, 66, 88, 110].map((x, i) => <circle key={x} cx={x} cy="146" r="6" fill={i === 3 ? '#ff5a4a' : '#6ee787'} {...s} strokeWidth={2} />)}
    <path d="M132 140 h40 M132 150 h40 M132 160 h40" {...h} stroke="#999" />
    <path d="M70 76 Q100 50 130 76 M82 90 Q100 74 118 90" fill="none" stroke={M} strokeWidth="7" strokeLinecap="round" />
    <path d="M28 176 v8 h20 v-8 M152 176 v8 h20 v-8" fill={I} {...s} />
  </>),
  buku: (<>
    <path d="M30 26 Q30 14 44 14 H168 V170 H44 Q30 170 30 184Z" fill={C} {...s} />
    <path d="M30 184 Q30 170 44 170 H168 V190 H44 Q30 190 30 184Z" fill={K} {...s} /><path d="M46 177 H164 M46 183 H164" {...h} />
    <path d="M48 14 V170" {...s} /><path d="M58 24 H156 V160 H58Z" {...jahit} />
    <circle cx="108" cy="82" r="30" fill={E} {...s} /><circle cx="103" cy="77" r="12" fill="none" stroke={I} strokeWidth="5" /><path d="M112 86 L124 98" {...s} strokeWidth={6} />
    <path d="M76 128 h64 M86 142 h44" stroke="#e8cf9a" strokeWidth="6" strokeLinecap="round" />
    <path d="M140 14 V66 L150 56 L160 66 V14Z" fill={M} {...s} />
  </>),
};
export const DAFTAR_BENDA = [...Object.keys(BENDA), ...Object.keys(FOTO_BENDA)];

export const Benda: React.FC<{nama: string; ukuran: number; tunda?: number; diam?: boolean}> = ({nama, ukuran, tunda = 0, diam}) => {
  if (FOTO_BENDA[nama]) return <BendaFoto nama={nama} ukuran={ukuran} tunda={tunda} diam={diam} />;
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = diam ? 1 : spring({frame: f - tunda, fps, config: {damping: 10, mass: 0.7}});
  const kilat = diam ? -1 : (f - tunda) % 75;
  const grad = (id: string, warna: string[]) => <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">{warna.map((w, i) => <stop key={i} offset={i / (warna.length - 1)} stopColor={w} />)}</linearGradient>;
  return (
    <svg viewBox="0 0 200 200" width={ukuran} height={ukuran} style={{overflow: 'visible', scale: String(m), rotate: `${(1 - m) * -40 + (diam ? 0 : Math.sin(f / 26) * 3)}deg`, translate: `0px ${diam ? 0 : Math.sin(f / 19) * ukuran * 0.02}px`, filter: 'drop-shadow(0 10px 12px rgba(0,0,0,.35))'}}>
      <defs>
        {grad('emas', ['#ffe59a', '#c9962e', '#8f6718', '#e0b450'])}
        {grad('kulit', ['#b9804f', '#8a5a34', '#5c3a22'])}
        {grad('baja', ['#f4f6f8', '#9aa1a9', '#656b73'])}
        {grad('lilin', ['#d4453b', '#a8231c', '#70140f'])}
        {grad('layar', ['#3f8fb0', '#1c3f66'])}
        <radialGradient id="sinar"><stop offset="0" stopColor="#ffd86b" stopOpacity="0.6" /><stop offset="1" stopColor="#ffd86b" stopOpacity="0" /></radialGradient>
        <pattern id="arsir" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V7" stroke={I} strokeWidth="2" /></pattern>
        <pattern id="kotak" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 5 H20 M5 0 V20" stroke={I} strokeWidth="3" opacity="0.3" /><path d="M0 14 H20 M14 0 V20" stroke={K} strokeWidth="1.5" opacity="0.45" /></pattern>
      </defs>
      {BENDA[nama] ?? BENDA.kaca}
      {/* bintang kilau berkala */}
      {kilat >= 0 && kilat < 20 ? <path d="M0 -18 Q2 -2 18 0 Q2 2 0 18 Q-2 2 -18 0 Q-2 -2 0 -18Z" fill="#fff" transform={`translate(${52 + (nama.length % 3) * 14} 46) scale(${Math.sin((kilat / 20) * Math.PI)}) rotate(${kilat * 6})`} /> : null}
    </svg>
  );
};
