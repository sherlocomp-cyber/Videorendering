// Gaya "sinema": terinspirasi end kredit film detektif Victoria. Semua aset digambar kode, asli.
// Tiap adegan = satu halaman kertas tua: terbuka lewat rembesan tinta -> bergerak -> membeku
// -> berubah menjadi gambar pena -> ditimpa halaman berikutnya.
import React from 'react';
import {AbsoluteFill, Easing, Freeze, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Tema} from './tema';
import {BUTIR} from './tekstur';
import {Suasana} from './suasana';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TINTA = '#1a1714', MERAH = '#8e1b12';
export const REMBES = 16; // frame rembesan halaman baru; halaman lama ditahan selama ini

export const TEMA_SINEMA: Tema = {
  latar: '#f0ede6', latar2: '#e3dfd5', teks: '#1d1a16', aksen: '#8e1b12',  // latar = warna opening-3s (0xf0ede6)
  judul: '"Playfair Display", Cairo, serif', isi: 'Montserrat, Cairo, sans-serif', motif: '',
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
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #fcfbf8 0%, #f5f2ec 62%, #eeebe3 100%)'}}>
      <svg width={w} height={h} style={{position: 'absolute'}}>
        {Array.from({length: 9}, (_, i) => (
          <path key={i} d={gumpal(r(`nx${i}`) * w, r(`ny${i}`) * h, (70 + r(`nr${i}`) * 230) * u, `${benih}n${i}`)} fill="#8a8070" opacity={0.02 + r(`no${i}`) * 0.03} />
        ))}
        {/* arsiran gravir di dua sudut */}
        {Array.from({length: 26}, (_, i) => <path key={`a${i}`} d={`M0 ${(i + 1) * 15 * u}L${(i + 1) * 15 * u} 0`} stroke={TINTA} strokeWidth={1.6 * u} opacity={0.13 * (1 - i / 26)} />)}
        {Array.from({length: 26}, (_, i) => <path key={`b${i}`} d={`M${w} ${h - (i + 1) * 15 * u}L${w - (i + 1) * 15 * u} ${h}`} stroke={TINTA} strokeWidth={1.6 * u} opacity={0.13 * (1 - i / 26)} />)}
        <rect x={30 * u} y={30 * u} width={w - 60 * u} height={h - 60 * u} fill="none" stroke={TINTA} strokeWidth={2.5 * u} opacity={0.3} />
        <rect x={44 * u} y={44 * u} width={w - 88 * u} height={h - 88 * u} fill="none" stroke={TINTA} strokeWidth={1 * u} opacity={0.25} />
        {/* siku sudut bergaya cetakan lama */}
        {[[0, 0, 1, 1], [1, 0, -1, 1], [0, 1, 1, -1], [1, 1, -1, -1]].map(([ax, ay, sx, sy], i) => {
          const x0 = (ax ? w - 58 * u : 58 * u), y0 = (ay ? h - 58 * u : 58 * u), L = 46 * u;
          return <path key={`s${i}`} d={`M${x0} ${y0 + sy * L}V${y0}H${x0 + sx * L}`} fill="none" stroke={MERAH} strokeWidth={4 * u} strokeLinecap="square" opacity={0.7} />;
        })}
      </svg>
      <AbsoluteFill style={{backgroundImage: BUTIR, opacity: 0.32, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${160 * u}px rgba(90,80,65,.07)`}} />
    </AbsoluteFill>
  );
};

const Cipratan: React.FC<{benih: string; mulai: number; jumlah?: number}> = ({benih, mulai, jumlah = 4}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  return (
    <svg width={w} height={h} style={{position: 'absolute', mixBlendMode: 'multiply'}}>
      {Array.from({length: jumlah}, (_, i) => {
        const r = (k: string) => random(`${benih}c${i}${k}`);
        const kiri = r('s') > 0.5;
        const cx = w * (kiri ? 0.005 + r('x') * 0.06 : 0.935 + r('x') * 0.06), cy = h * (0.08 + r('y') * 0.84);
        const s = interpolate(f, [mulai + i * 3, mulai + i * 3 + 7], [0, 1], {...clamp, easing: Easing.out(Easing.exp)});
        if (!s) return null;
        const R = (20 + r('r') * 38) * u * s, c = r('w') > 0.7 ? MERAH : TINTA;
        return (
          <g key={i} fill={c} opacity={0.6}>
            <path d={gumpal(cx, cy, R, `${benih}c${i}`)} />
            {Array.from({length: 9}, (_, j) => {
              const g = r(`g${j}`) * 6.28, j2 = R * (1.3 + r(`j${j}`) * 1.4);
              return <circle key={j} cx={cx + Math.cos(g) * j2} cy={cy + Math.sin(g) * j2} r={(2 + r(`t${j}`) * 7) * u * s} />;
            })}
          </g>
        );
      })}
    </svg>
  );
};

// foto/gambar -> gambar pena: garis tepi hitam + nada sepia bertingkat
const FilterPena = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id="pena" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" result="abu" />
      <feConvolveMatrix in="abu" order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" edgeMode="duplicate" result="tepi" />
      <feColorMatrix in="tepi" type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.14  0 0 0 0 0.12  2.3 0 0 0 0" result="garis" />
      <feComponentTransfer in="abu" result="nada">
        <feFuncR type="discrete" tableValues="0.24 0.46 0.70 0.89 0.98" />
        <feFuncG type="discrete" tableValues="0.23 0.44 0.68 0.87 0.96" />
        <feFuncB type="discrete" tableValues="0.21 0.41 0.64 0.83 0.93" />
      </feComponentTransfer>
      <feComposite in="garis" in2="nada" operator="over" />
    </filter>
  </svg>
);

export const lamaBeku = (a: any, dur: number, fps: number) => {
  // foto/video barang dan adegan promosi tidak pernah dijadikan gambar pena
  if (['produk', 'gejala', 'kriteria', 'cocok', 'jujur', 'ajakan'].includes(a.jenis) || (a.file && a.promo)) return 0;
  if (a.beku !== undefined) return Math.min(Math.round(a.beku * fps), Math.floor(dur * 0.6));
  // peragaan harus terlihat bergerak sampai selesai, dan teksnya kecil: jangan dijadikan gambar pena
  if (['sinyal', 'ponsel', 'jaringan', 'sandi', 'pindai', 'pembuka', 'timbangan', 'grafik', 'lini', 'tangga'].includes(a.jenis)) return 0;
  if (a.jenis === 'tebak') return Math.round(0.45 * fps);
  return Math.round(Math.min(1.1 * fps, dur * 0.22));
};

export const Halaman: React.FC<{a: any; i: number; mulai: number; dur: number; terakhir: boolean; children: React.ReactNode}> = ({a, i, mulai, dur, children}) => {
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
  const skala = 1 + 0.018 * t + (f >= beku && tahan ? 0.014 * (1 - hentak) : 0);
  const putar = arah * (0.3 * t + (f >= beku && tahan ? 0.25 * (1 - hentak) : 0));
  const isi = <Freeze frame={beku} active={(x) => tahan > 0 && x >= beku}>{children}</Freeze>;
  // latar hidup sengaja di luar filter pena: gradasinya pecah menjadi cincin bila difilter
  const latar = a.latar === false || a.jenis === 'gambar' ? null : <Suasana benih={benih} i={i} mulai={mulai} />;  // tidak dibekukan: latar terus bergeser
  const d = masuk < 1 ? rembesan(masuk, w, h, benih) : '';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={masuk < 1 ? {clipPath: d ? `path('${d}')` : 'inset(50%)'} : undefined}>
        <Kertas benih={benih} />
        <Cipratan benih={benih} mulai={i ? 6 : 2} jumlah={2} />
        <AbsoluteFill style={{scale: String(skala), rotate: `${putar}deg`}}>
          {latar}
          {pena < 1 ? <AbsoluteFill>{isi}</AbsoluteFill> : null}
          {pena > 0 ? (
            <AbsoluteFill style={pena < 1 ? {clipPath: `path('${rembesan(pena, w, h, benih + 'p') || 'M0 0Z'}')`} : undefined}>
              {pena < 1 ? <><Kertas benih={benih} />{latar}</> : null}
              <FilterPena />
              <AbsoluteFill style={{filter: 'url(#pena)'}}>{isi}</AbsoluteFill>
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
        {tahan && f >= beku ? <Cipratan benih={benih + 'b'} mulai={beku} jumlah={3} /> : null}
        {tahan && f >= beku ? <AbsoluteFill style={{background: '#ffffff', opacity: 0.38 * Math.pow(hentak, 3)}} /> : null}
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
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={random(`dx${k}-${i}`) * w} cy={random(`dy${k}-${i}`) * h} r={(1.5 + random(`dr${k}-${i}`) * 4) * u} fill={TINTA} opacity={0.22} />)}
        {random(`g${Math.floor(f / 7)}`) > 0.55 ? <path d={`M${random(`gx${Math.floor(f / 7)}`) * w} 0V${h}`} stroke={TINTA} strokeWidth={1.4 * u} opacity={0.2} /> : null}
      </svg>
      <AbsoluteFill style={{background: '#2b2822', opacity: random(`kedip${k}`) * 0.012, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 66%, rgba(90,80,65,.05))'}} />
    </AbsoluteFill>
  );
};
