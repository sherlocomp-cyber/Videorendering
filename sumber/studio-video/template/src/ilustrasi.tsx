// Ilustrasi garis yang "digambar" lalu melayang halus. Pakai: {"ilustrasi":"lampu"}
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {GAMBAR_PERANGKAT} from './perangkat';
import p from './proyek.json';

export const GAMBAR: Record<string, string> = {
  // dunia detektif
  topi: 'M14 62 C14 30 32 18 50 18 C68 18 86 30 86 62 Z M14 62 C6 64 4 72 8 76 C18 70 26 68 32 62 M86 62 C94 64 96 72 92 76 C82 70 74 68 68 62 M44 18 C40 8 50 8 50 14 C50 8 60 8 56 18 M50 20 V62 M32 24 C28 36 28 50 30 62 M68 24 C72 36 72 50 70 62',
  pipa: 'M6 28 L14 24 C38 38 44 62 60 64 V48 H88 V66 C88 90 56 94 42 74 C30 58 24 40 6 34 Z M60 48 C60 42 88 42 88 48 M74 36 C66 28 84 22 74 10',
  jejak: 'M28 56 C16 56 14 34 22 24 C30 14 42 22 40 36 C39 46 36 56 28 56 Z M24 64 H36 C36 76 24 76 24 64 Z M68 40 C56 40 54 18 62 10 C70 2 82 8 80 22 C79 32 76 40 68 40 Z M64 48 H76 C76 60 64 60 64 48 Z',
  lentera: 'M38 24 H62 L70 38 V74 L62 84 H38 L30 74 V38 Z M38 24 C38 6 62 6 62 24 M30 38 H70 M30 74 H70 M50 66 C38 62 46 50 50 44 C54 50 62 62 50 66 Z M38 84 V92 H62 V84',
  jamsaku: 'M50 22 A34 34 0 1 0 50.1 22 Z M50 30 A26 26 0 1 0 50.1 30 Z M50 40 V56 L62 62 M44 22 V14 H56 V22 M46 14 C38 2 62 2 54 14 M38 8 C20 6 10 20 12 40',
  surat: 'M8 24 H92 V78 H8 Z M8 24 L50 56 L92 24 M8 78 L38 48 M92 78 L62 48 M50 54 A10 10 0 1 0 50.1 54 Z',
  berkas: 'M8 22 H38 L46 32 H92 V86 H8 Z M20 46 H68 M20 58 H78 M20 70 H56',
  borgol: 'M28 44 A22 22 0 1 0 28.1 44 Z M28 54 A12 12 0 1 0 28.1 54 Z M72 44 A22 22 0 1 0 72.1 44 Z M72 54 A12 12 0 1 0 72.1 54 Z M34 45 C40 22 60 22 66 45',
  kuncikuno: 'M28 30 A20 20 0 1 0 28.1 30 Z M28 42 A8 8 0 1 0 28.1 42 Z M48 50 H94 M76 50 V68 M88 50 V64',
  lampujalan: 'M50 40 V92 M36 92 H64 M38 14 H62 L58 38 H42 Z M34 14 L50 4 L66 14 M50 22 V30 M40 48 H60 M26 24 L16 20 M74 24 L84 20',
  menarajam: 'M36 94 V34 H64 V94 M36 34 L42 22 L50 4 L58 22 L64 34 M50 40 A10 10 0 1 0 50.1 40 Z M50 44 V50 H55 M42 68 V84 M50 68 V84 M58 68 V84 M14 94 H86',
  biola: 'M50 40 C32 36 30 56 40 60 C24 70 30 94 50 94 C70 94 76 70 60 60 C70 56 68 36 50 40 Z M50 40 V10 M44 10 H56 M46 4 C46 0 54 0 54 4 V10 M50 46 V84 M44 72 H56 M41 66 V76 M59 66 V76',
  cangkir: 'M20 46 H70 V64 C70 86 20 86 20 64 Z M70 52 C90 48 90 72 68 72 M10 90 H82 M34 34 C28 26 40 22 34 12 M52 34 C46 26 58 22 52 12',
  lampu: 'M50 8 C30 8 18 23 18 39 C18 52 28 57 34 68 H66 C72 57 82 52 82 39 C82 23 70 8 50 8 Z M36 77 H64 M40 86 H60 M50 68 V44 L40 34 M50 44 L60 34',
  kaca: 'M42 10 A32 32 0 1 0 42.1 10 Z M65 65 L92 92 M28 32 Q34 22 46 22',
  tanya: 'M30 30 C30 4 74 6 72 32 C71 50 50 48 50 68 M50 86 v3',
  seru: 'M50 10 V64 M50 84 v3',
  cek: 'M50 6 A44 44 0 1 0 50.1 6 Z M28 52 L44 68 L74 34',
  silang: 'M50 6 A44 44 0 1 0 50.1 6 Z M32 32 L68 68 M68 32 L32 68',
  hp: 'M30 6 H70 Q76 6 76 12 V88 Q76 94 70 94 H30 Q24 94 24 88 V12 Q24 6 30 6 Z M42 14 H58 M46 84 H54',
  laptop: 'M18 20 H82 V66 H18 Z M6 76 H94 L86 66 H14 Z',
  buku: 'M50 22 C38 12 22 12 8 16 V82 C22 78 38 78 50 88 C62 78 78 78 92 82 V16 C78 12 62 12 50 22 Z M50 22 V88',
  kunci: 'M26 44 H74 V90 H26 Z M34 44 V30 C34 6 66 6 66 30 V44 M50 60 V74',
  wifi: 'M8 36 C32 12 68 12 92 36 M22 52 C38 36 62 36 78 52 M36 68 C44 60 56 60 64 68 M50 84 v3',
  hati: 'M50 88 C10 60 6 40 12 27 C20 10 42 12 50 30 C58 12 80 10 88 27 C94 40 90 60 50 88 Z',
  jam: 'M50 8 A42 42 0 1 0 50.1 8 Z M50 24 V50 L68 62',
  bintang: 'M50 6 L63 36 L95 39 L71 60 L78 92 L50 75 L22 92 L29 60 L5 39 L37 36 Z',
  hujan: 'M26 56 C4 56 8 28 28 30 C30 6 70 6 72 30 C94 28 96 56 74 56 Z M30 68 L24 84 M52 68 L46 84 M74 68 L68 84',
  gunung: 'M4 86 L36 30 L52 56 L66 38 L96 86 Z M28 44 L36 50 L44 44',
  masjid: 'M14 90 V54 H86 V90 M28 54 C24 34 50 30 50 14 C50 30 76 34 72 54 M42 90 V72 C42 62 58 62 58 72 V90 M4 90 H96',
  target: 'M50 6 A44 44 0 1 0 50.1 6 Z M50 26 A24 24 0 1 0 50.1 26 Z M50 46 A4 4 0 1 0 50.1 46 Z',
  roket: 'M50 6 C68 22 68 48 62 68 H38 C32 48 32 22 50 6 Z M38 52 L22 76 L38 68 M62 52 L78 76 L62 68 M44 76 L50 94 L56 76 M50 30 A8 8 0 1 0 50.1 30 Z',
  sidik: 'M20 80 C12 40 28 12 52 12 C78 12 88 40 84 62 M32 88 C22 56 28 26 52 26 C72 26 76 46 72 72 C70 82 60 80 62 66 M44 92 C36 62 36 40 52 40 C62 40 62 52 60 62 M50 54 C48 68 52 82 56 90',
  uang: 'M6 24 H94 V76 H6 Z M50 36 A14 14 0 1 0 50.1 36 Z M16 38 v24 M84 38 v24',
  orang: 'M50 10 A18 18 0 1 0 50.1 10 Z M16 92 C16 40 84 40 84 92',
};

Object.assign(GAMBAR, GAMBAR_PERANGKAT);

export const Ilustrasi: React.FC<{nama: string; ukuran: number; warna: string; tunda?: number}> = ({nama, ukuran, warna, tunda = 0}) => {
  const f = useCurrentFrame();
  const d = GAMBAR[nama] ?? GAMBAR.tanya;
  const g = interpolate(f - tunda, [0, 28], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // tinta di kertas: sapuan cat air di belakang, garis sedikit bergelombang seperti ditarik tangan, bayangan tipis
  const id = React.useId().replace(/:/g, '');
  const seni = (p as any).atmosfer !== false;
  const cat = seni && !/^#f{3}(f{3})?$/i.test(warna); // tanda putih di kartu berwarna tidak diberi sapuan
  return (
    <svg viewBox="-4 -4 108 108" width={ukuran} height={ukuran} style={{overflow: 'visible', translate: `0px ${Math.sin(f / 16) * ukuran * 0.025}px`, rotate: `${Math.sin(f / 30) * 3}deg`, filter: seni ? `drop-shadow(${ukuran * 0.014}px ${ukuran * 0.02}px ${ukuran * 0.012}px rgba(42,24,4,.32))` : undefined}}>
      {seni ? (
        <defs>
          <filter id={`t${id}`} x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={2} seed={4} /><feDisplacementMap in="SourceGraphic" scale={2.4} xChannelSelector="R" yChannelSelector="G" /></filter>
          <filter id={`c${id}`} x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={3} seed={11} /><feDisplacementMap in="SourceGraphic" scale={17} xChannelSelector="R" yChannelSelector="G" /></filter>
        </defs>
      ) : null}
      {cat ? (
        <g filter={`url(#c${id})`} opacity={1 - g}>
          <ellipse cx="46" cy="53" rx="44" ry="39" fill="#e0a53a" opacity={0.2} />
          <ellipse cx="58" cy="44" rx="30" ry="27" fill={warna} opacity={0.14} />
        </g>
      ) : null}
      <circle cx="50" cy="50" r="52" fill={warna} opacity={0.12 * (1 - g)} />
      <circle cx="50" cy="50" r="58" fill="none" stroke={warna} strokeWidth={1.4} strokeDasharray="1.5 6" strokeLinecap="round" opacity={0.6 * (1 - g)} transform={`rotate(${f * 0.5} 50 50)`} />
      {d.split(/(?=M)/).map((p, i) => <path key={`i${i}`} d={p} fill={warna} opacity={/[Zz]\s*$/.test(p) ? 0.2 * (1 - g) : 0} transform="translate(3 3)" />)}
      {d.split(/(?=M)/).map((p, i) => <path key={`e${i}`} d={p} fill="none" stroke="#fff" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={g} opacity={g >= 1 ? 0 : 0.35} transform="translate(-1.6 -1.6)" />)}
      <g filter={seni ? `url(#t${id})` : undefined}>
        {d.split(/(?=M)/).map((p, i) => <path key={i} d={p} fill="none" stroke={warna} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={g} opacity={g >= 1 ? 0 : 1} />)}
      </g>
      <path d="M88 8 l2.4 6.6 l6.6 2.4 l-6.6 2.4 l-2.4 6.6 l-2.4 -6.6 l-6.6 -2.4 l6.6 -2.4Z" fill={warna} opacity={0.85 * (1 - g) * (0.5 + 0.5 * Math.sin(f / 9))} />
    </svg>
  );
};
