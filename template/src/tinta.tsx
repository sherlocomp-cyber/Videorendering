// Gaya "sinema": terinspirasi end kredit film detektif Victoria. Semua aset digambar kode, asli.
// Tiap adegan = satu halaman kertas tua: terbuka lewat rembesan tinta -> bergerak -> membeku
// -> berubah menjadi gambar pena -> ditimpa halaman berikutnya.
import React from 'react';
import {AbsoluteFill, Easing, Freeze, Img, getInputProps, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Tema} from './tema';
import {BUTIR} from './tekstur';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TINTA = '#1a1714', MERAH = '#8e1b12';
export const REMBES = 16; // frame rembesan halaman baru; halaman lama ditahan selama ini

export const TEMA_SINEMA: Tema = {
  latar: '#f0ede6', latar2: '#e3dfd5', teks: '#1d1a16', aksen: '#8e1b12',  // latar = warna opening-3s (0xf0ede6)
  judul: '"IM Fell English", Cairo, serif', isi: 'Montserrat, Cairo, sans-serif', motif: '',
};

export const sinemaAktif = (p: any) => p.sinema !== false;

// gumpalan tinta bertepi tak rata, sebagai path (sinkron, aman untuk render per frame)
const gumpal = (cx: number, cy: number, r: number, benih: string) => {
  const n = 40, a1 = random(benih + 'a') * 6.28, a2 = random(benih + 'b') * 6.28, a3 = random(benih + 'c') * 6.28;
  let d = '';
  for (let i = 0; i < n; i++) {
    const s = (i / n) * Math.PI * 2;
    const k = 1 + 0.16 * Math.sin(3 * s + a1) + 0.1 * Math.sin(7 * s + a2) + 0.06 * Math.sin(13 * s + a3);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(s) * r * k).toFixed(1)} ${(cy + Math.sin(s) * r * k).toFixed(1)}`;
  }
  return d + 'Z';
};

const rembesan = (p: number, w: number, h: number, benih: string) => {
  const D = Math.hypot(w, h);
  return Array.from({length: 7}, (_, i) => {
    const q = Math.max(0, Math.min(1, (p - i * 0.045) / (1 - i * 0.045)));
    if (!q) return '';
    const cx = i ? w * (0.05 + random(`${benih}x${i}`) * 0.9) : w * 0.5;
    const cy = i ? h * (0.05 + random(`${benih}y${i}`) * 0.9) : h * 0.45;
    return gumpal(cx, cy, q * D * (i ? 0.42 : 0.72), `${benih}${i}`);
  }).join(' ');
};

export const Kertas: React.FC<{benih: string}> = ({benih}) => {
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  const r = (k: string) => random(benih + k);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #f8f6f1 0%, #f0ede6 62%, #e4e0d6 100%)'}}>
      <svg width={w} height={h} style={{position: 'absolute'}}>
        {Array.from({length: 9}, (_, i) => (
          <path key={i} d={gumpal(r(`nx${i}`) * w, r(`ny${i}`) * h, (70 + r(`nr${i}`) * 230) * u, `${benih}n${i}`)} fill="#8a8070" opacity={0.02 + r(`no${i}`) * 0.03} />
        ))}
        {/* arsiran gravir di dua sudut */}
        {Array.from({length: 26}, (_, i) => <path key={`a${i}`} d={`M0 ${(i + 1) * 15 * u}L${(i + 1) * 15 * u} 0`} stroke={TINTA} strokeWidth={1.6 * u} opacity={0.13 * (1 - i / 26)} />)}
        {Array.from({length: 26}, (_, i) => <path key={`b${i}`} d={`M${w} ${h - (i + 1) * 15 * u}L${w - (i + 1) * 15 * u} ${h}`} stroke={TINTA} strokeWidth={1.6 * u} opacity={0.13 * (1 - i / 26)} />)}
        <rect x={30 * u} y={30 * u} width={w - 60 * u} height={h - 60 * u} fill="none" stroke={TINTA} strokeWidth={2.5 * u} opacity={0.3} />
        <rect x={44 * u} y={44 * u} width={w - 88 * u} height={h - 88 * u} fill="none" stroke={TINTA} strokeWidth={1 * u} opacity={0.25} />
      </svg>
      <AbsoluteFill style={{backgroundImage: BUTIR, opacity: 0.32, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${200 * u}px rgba(70,62,52,.2)`}} />
    </AbsoluteFill>
  );
};

// Latar kertas bersifat statis per adegan, tetapi mahal digambar tiap frame (SVG + butiran + blend).
// render.py memanggangnya sekali jadi JPEG (komposisi Still `Kertas-{i}`); bila ada, dipakai di sini.
export const KertasStill: React.FC<{i: number; jenis: string}> = ({i, jenis}) => <Kertas benih={`hal${i}-${jenis}`} />;
const dipanggang = (k: 'kertas' | 'pena' = 'kertas', i?: number) => {
  const b = (getInputProps() as any)?.bake;
  return k === 'kertas' ? !!b?.kertas : Array.isArray(b?.pena) && b.pena.includes(i);
};
const GambarBake: React.FC<{nama: string}> = ({nama}) => <Img src={staticFile(`bake/${nama}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />;
const KertasLatar: React.FC<{benih: string; i: number}> = ({benih, i}) =>
  dipanggang() ? <Img src={staticFile(`bake/kertas-${i}.jpg`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} /> : <Kertas benih={benih} />;

const Cipratan: React.FC<{benih: string; mulai: number; jumlah?: number}> = ({benih, mulai, jumlah = 4}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  return (
    <svg width={w} height={h} style={{position: 'absolute', mixBlendMode: 'multiply'}}>
      {Array.from({length: jumlah}, (_, i) => {
        const r = (k: string) => random(`${benih}c${i}${k}`);
        const kiri = r('s') > 0.5;
        const cx = w * (kiri ? -0.03 + r('x') * 0.07 : 0.96 + r('x') * 0.07), cy = h * (0.06 + r('y') * 0.86); // di tepi: tidak menimpa teks (ruang aman 8%)
        const s = interpolate(f, [mulai + i * 3, mulai + i * 3 + 7], [0, 1], {...clamp, easing: Easing.out(Easing.exp)});
        if (!s) return null;
        const R = (30 + r('r') * 50) * u * s, c = r('w') > 0.7 ? MERAH : TINTA;
        return (
          <g key={i} fill={c} opacity={0.72}>
            <path d={gumpal(cx, cy, R, `${benih}c${i}`)} />
            {Array.from({length: 14}, (_, j) => {
              const g = r(`g${j}`) * 6.28, j2 = R * (1.2 + r(`j${j}`) * 1.0);
              return <circle key={j} cx={cx + Math.cos(g) * j2} cy={cy + Math.sin(g) * j2} r={(3 + r(`t${j}`) * 12) * u * s} />;
            })}
          </g>
        );
      })}
    </svg>
  );
};

const Kaligrafi: React.FC<{teks: string; mulai: number}> = ({teks, mulai}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  const x = interpolate(f, [mulai, mulai + 22], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const g = interpolate(f, [mulai + 10, mulai + 30], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', top: h * (h > w ? 0.078 : 0.095), left: 0, right: 0, textAlign: 'center'}}>
      <div style={{display: 'inline-block', clipPath: `inset(-30% ${(1 - x) * 100}% -30% -5%)`}}>
        <span style={{fontFamily: 'Montserrat, Cairo, sans-serif', fontStyle: 'normal', fontWeight: 800, letterSpacing: 1 * u, fontSize: Math.min(52, 900 / Math.max(10, teks.length)) * u, color: MERAH, padding: `0 ${24 * u}px`, lineHeight: 1.1}}>{teks}</span>
        <svg width="100%" height={26 * u} viewBox="0 0 400 26" preserveAspectRatio="none" style={{display: 'block', marginTop: -4 * u}}>
          <path d="M10 14 C90 0 150 26 210 13 S330 2 390 12" fill="none" stroke={TINTA} strokeWidth={2.2} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={g} opacity={0.75} />
        </svg>
      </div>
    </div>
  );
};

// foto/gambar -> gambar pena: garis tepi hitam + nada sepia bertingkat
export const FilterPena = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id="pena" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" result="abu" />
      <feConvolveMatrix in="abu" order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" edgeMode="duplicate" result="tepi" />
      <feColorMatrix in="tepi" type="matrix" values="0 0 0 0 0.10  0 0 0 0 0.09  0 0 0 0 0.08  2.8 0 0 0 0" result="garis" />
      <feComponentTransfer in="abu" result="nada">
        <feFuncR type="discrete" tableValues="0.12 0.34 0.60 0.83 0.95" />
        <feFuncG type="discrete" tableValues="0.11 0.32 0.58 0.81 0.93" />
        <feFuncB type="discrete" tableValues="0.10 0.29 0.54 0.77 0.90" />
      </feComponentTransfer>
      <feComposite in="garis" in2="nada" operator="over" />
    </filter>
  </svg>
);

export const lamaBeku = (a: any, dur: number, fps: number) => {
  if (a.beku !== undefined) return Math.min(Math.round(a.beku * fps), Math.floor(dur * 0.6));
  if (a.jenis === 'tebak') return Math.round(0.45 * fps);
  return Math.round(Math.min(1.1 * fps, dur * 0.22));
};

export const Halaman: React.FC<{a: any; i: number; dur: number; terakhir: boolean; children: React.ReactNode}> = ({a, i, dur, terakhir, children}) => {
  const f = useCurrentFrame();
  const {width: w, height: h, fps} = useVideoConfig();
  const benih = `hal${i}-${a.jenis}`;
  const tahan = lamaBeku(a, dur, fps);
  const beku = dur - tahan;
  const masuk = i === 0 ? 1 : interpolate(f, [0, REMBES], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const pena = tahan ? interpolate(f, [beku, beku + Math.max(6, tahan * 0.6)], [0, 1], {...clamp, easing: Easing.out(Easing.quad)}) : 0;
  const hentak = tahan && f >= beku ? interpolate(f, [beku, beku + 12], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const arah = i % 2 ? -1 : 1;
  const t = f / Math.max(1, dur);
  const skala = 1 + 0.035 * t + (f >= beku && tahan ? 0.028 * (1 - hentak) : 0);
  const putar = arah * (0.55 * t + (f >= beku && tahan ? 0.45 * (1 - hentak) : 0));
  // fase pena: isi sudah beku, jadi gambar beku dan gambar-pena dipanggang sekali (render.py) lalu hanya ditampilkan
  const bp = tahan > 0 && f >= beku && dipanggang('pena', i);
  const isi = bp ? <GambarBake nama={`beku-${i}`} /> : <Freeze frame={beku} active={(x) => tahan > 0 && x >= beku}>{children}</Freeze>;
  const d = masuk < 1 ? rembesan(masuk, w, h, benih) : '';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={masuk < 1 ? {clipPath: d ? `path('${d}')` : 'inset(50%)'} : undefined}>
        <KertasLatar benih={benih} i={i} />
        <Cipratan benih={benih} mulai={i ? 6 : 2} jumlah={3} />
        <AbsoluteFill style={{scale: String(skala), rotate: `${putar}deg`}}>
          {pena < 1 ? <AbsoluteFill>{isi}</AbsoluteFill> : null}
          {pena > 0 ? (
            <AbsoluteFill style={pena < 1 ? {clipPath: `path('${rembesan(pena, w, h, benih + 'p') || 'M0 0Z'}')`} : undefined}>
              {pena < 1 ? <KertasLatar benih={benih} i={i} /> : null}
              {bp ? <GambarBake nama={`pena-${i}`} /> : <><FilterPena /><AbsoluteFill style={{filter: 'url(#pena)'}}>{isi}</AbsoluteFill></>}
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
        {tahan && f >= beku ? <Cipratan benih={benih + 'b'} mulai={beku} jumlah={4} /> : null}
        {a.kaligrafi ? <Kaligrafi teks={String(a.kaligrafi)} mulai={i ? REMBES : 6} /> : null}
        {tahan && f >= beku ? <AbsoluteFill style={{background: '#ffffff', opacity: 0.38 * Math.pow(hentak, 3)}} /> : null}
        {terakhir ? <AbsoluteFill style={{background: '#0b0704', opacity: interpolate(f, [dur - 9, dur - 1], [0, 0.85], clamp)}} /> : null}
      </AbsoluteFill>
      {d ? (
        <svg width={w} height={h} style={{position: 'absolute', filter: `blur(${5 * Math.min(w, h) / 1080}px)`}}>
          <defs>
            <mask id={`tepi${i}`}>
              <rect width={w} height={h} fill="#fff" />
              <path d={d} fill="#000" />
            </mask>
          </defs>
          <path d={d} fill="none" stroke={TINTA} strokeWidth={46 * (1 - masuk) * Math.min(w, h) / 1080} opacity={0.8} mask={`url(#tepi${i})`} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

// debu, goresan film, kedip lampu proyektor
export const FilmTua: React.FC = () => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  const k = Math.floor(f / 2);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={w} height={h} style={{position: 'absolute'}}>
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={random(`dx${k}-${i}`) * w} cy={random(`dy${k}-${i}`) * h} r={(1.5 + random(`dr${k}-${i}`) * 4) * u} fill={TINTA} opacity={0.4} />)}
        {random(`g${Math.floor(f / 7)}`) > 0.55 ? <path d={`M${random(`gx${Math.floor(f / 7)}`) * w} 0V${h}`} stroke={TINTA} strokeWidth={1.4 * u} opacity={0.2} /> : null}
      </svg>
      <AbsoluteFill style={{background: '#2b2822', opacity: 0.01 + random(`kedip${k}`) * 0.02, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(40,34,28,.2))'}} />
    </AbsoluteFill>
  );
};
