// Aset tutorial HP & laptop (vektor buatan sendiri, bebas dipakai).
// Ilustrasi: {"ilustrasi":"ssd"}. Peragaan: {"jenis":"laptop","layar":[...]} dan {"jenis":"tombol","tombol":["Win","V"]}.
import React from 'react';
import {interpolate, spring, useCurrentFrame} from 'remotion';
import {Bingkai, usePas} from './detektif';
import type {Tema} from './tema';

const HPB = 'M30 6 H70 Q76 6 76 12 V88 Q76 94 70 94 H30 Q24 94 24 88 V12 Q24 6 30 6 Z ';
const LPB = 'M18 20 H82 V66 H18 Z M6 76 H94 L86 66 H14 Z ';

export const GAMBAR_PERANGKAT: Record<string, string> = {
  // HP
  'hp-baterai': HPB + 'M38 34 H62 V72 H38 Z M45 34 V28 H55 V34 M52 42 L44 55 H52 L48 66',
  'hp-panas': HPB + 'M42 46 C36 38 48 34 42 24 M58 46 C52 38 64 34 58 24 M46 62 A8 8 0 1 0 46.1 62 Z',
  'hp-notif': HPB + 'M36 60 H64 C58 54 62 38 50 36 C38 38 42 54 36 60 Z M46 66 H54',
  'hp-kunci': HPB + 'M38 48 H62 V68 H38 Z M42 48 V40 C42 30 58 30 58 40 V48',
  'hp-air': HPB + 'M50 32 C62 48 66 56 60 64 C54 72 40 68 40 58 C40 50 46 42 50 32 Z',
  'hp-foto': HPB + 'M32 40 H68 V66 H32 Z M50 45 A8 8 0 1 0 50.1 45 Z M40 40 L44 34 H56 L60 40',
  'hp-retak': HPB + 'M40 6 L52 34 L38 50 L58 64 L48 94 M52 34 L76 44',
  'simcard': 'M22 8 H62 L80 28 V92 H22 Z M34 46 H68 V78 H34 Z M34 62 H68 M51 46 V78',
  'microsd': 'M28 8 H66 V36 L76 46 V92 H28 Z M38 16 V30 M48 16 V30 M58 16 V30',
  'qr': 'M10 10 H38 V38 H10 Z M62 10 H90 V38 H62 Z M10 62 H38 V90 H10 Z M20 20 H28 V28 H20 Z M72 20 H80 V28 H72 Z M20 72 H28 V80 H20 Z M50 12 V36 M50 50 H64 V64 H50 Z M76 50 V72 H90 M60 78 H76 V90 M12 50 H36',
  // laptop & komponen
  'laptop-panas': LPB + 'M38 52 C32 44 44 40 38 30 M52 52 C46 44 58 40 52 30 M66 52 C60 44 72 40 66 30',
  'kipas': 'M50 6 A44 44 0 1 0 50.1 6 Z M50 42 A8 8 0 1 0 50.1 42 Z M50 42 C36 30 46 12 62 18 C66 30 58 40 50 42 M58 50 C70 36 88 46 82 62 C70 66 60 58 58 50 M50 58 C64 70 54 88 38 82 C34 70 42 60 50 58 M42 50 C30 64 12 54 18 38 C30 34 40 42 42 50',
  'ssd': 'M6 30 H94 V70 H6 Z M16 40 H40 V60 H16 Z M48 40 H72 V60 H48 Z M80 40 H88 M80 50 H88 M80 60 H88',
  'ram': 'M6 32 H94 V66 H54 V60 H46 V66 H6 Z M14 40 H26 V54 H14 Z M32 40 H44 V54 H32 Z M56 40 H68 V54 H56 Z M74 40 H86 V54 H74 Z',
  'baterai': 'M8 30 H84 V70 H8 Z M84 42 H92 V58 H84 M18 40 V60 M32 40 V60 M46 40 V60',
  'charger': 'M24 36 H76 V70 H24 Z M38 36 V14 M62 36 V14 M50 70 C50 92 80 82 90 92',
  'flashdisk': 'M30 38 H70 V92 H30 Z M36 38 V12 H64 V38 M44 20 V28 M56 20 V28 M50 56 A10 10 0 1 0 50.1 56 Z',
  'monitor': 'M8 14 H92 V68 H8 Z M42 68 L38 84 H62 L58 68 M28 88 H72',
  'printer': 'M26 30 V10 H74 V30 M10 30 H90 V70 H74 V58 H26 V70 H10 Z M26 58 H74 V90 H26 Z M34 70 H66 M34 80 H58',
  'proyektor': 'M8 34 H92 V70 H8 Z M66 40 A12 12 0 1 0 66.1 40 Z M18 46 H40 M18 56 H36 M20 70 V80 M80 70 V80',
  'keyboard': 'M4 28 H96 V74 H4 Z M14 40 H20 M28 40 H34 M42 40 H48 M56 40 H62 M70 40 H86 M14 52 H20 M28 52 H34 M42 52 H48 M56 52 H62 M70 52 H86 M28 64 H72',
  'mouse': 'M50 8 C28 8 26 26 26 46 V64 C26 100 74 100 74 64 V46 C74 26 72 8 50 8 Z M50 8 V42 M26 42 H74',
  'webcam': 'M50 8 A32 32 0 1 0 50.1 8 Z M50 26 A14 14 0 1 0 50.1 26 Z M50 72 V84 M28 90 H72',
  'bluetooth': 'M30 30 L70 70 L50 90 V10 L70 30 L30 70',
  'obeng': 'M62 8 L92 38 L76 54 L46 24 Z M56 42 L14 84 L10 92 L18 88 L60 46',
  'gigi': 'M42 6 H58 L61 20 L73 27 L86 22 L94 36 L83 46 V56 L94 66 L86 80 L73 75 L61 82 L58 94 H42 L39 82 L27 75 L14 80 L6 66 L17 56 V46 L6 36 L14 22 L27 27 L39 20 Z M50 36 A14 14 0 1 0 50.1 36 Z',
  // data, keamanan, dokumen
  'awan': 'M26 74 C4 74 6 44 30 46 C30 20 68 16 72 42 C98 40 98 74 74 74 Z M50 66 V46 M40 56 L50 46 L60 56',
  'perisai': 'M50 6 L86 20 V48 C86 72 68 86 50 94 C32 86 14 72 14 48 V20 Z M32 48 L46 62 L70 34',
  'sampah': 'M24 28 H76 L70 92 H30 Z M14 28 H86 M38 28 V14 H62 V28 M40 42 V78 M50 42 V78 M60 42 V78',
  'unduh': 'M50 10 V62 M30 44 L50 64 L70 44 M14 70 V88 H86 V70',
  'lokasi': 'M50 6 C28 6 20 22 20 36 C20 56 50 94 50 94 C50 94 80 56 80 36 C80 22 72 6 50 6 Z M50 24 A12 12 0 1 0 50.1 24 Z',
  'mikrofon': 'M38 18 C38 4 62 4 62 18 V48 C62 62 38 62 38 48 Z M24 46 C24 80 76 80 76 46 M50 72 V90 M34 90 H66',
  'speaker': 'M10 36 H28 L52 14 V86 L28 64 H10 Z M64 36 C72 44 72 56 64 64 M74 24 C92 40 92 60 74 76',
  'tabel': 'M8 14 H92 V86 H8 Z M8 32 H92 M8 50 H92 M8 68 H92 M36 14 V86 M64 14 V86',
  'slide': 'M8 16 H92 V68 H8 Z M20 30 H56 M20 42 H44 M62 56 V44 M72 56 V36 M82 56 V28 M50 68 V84 M32 90 L50 80 L68 90',
};

const TINTA = '#1d1a16', KERTAS = '#fbfaf5', MERAH = '#8e1b12';
type P = {a: any; t: Tema; dur: number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// layar laptop: kursor mengklik menu, satu jendela per langkah
export const Laptop: React.FC<P> = ({a, t, dur}) => {
  const {f, width, height, muncul} = usePas();
  const layar: {judul: string; menu: string[]; ketuk?: number}[] = a.layar ?? [];
  const n = Math.max(1, layar.length), bagi = (dur * 0.86) / n, i = Math.min(n - 1, Math.floor(f / bagi)), lokal = f - i * bagi;
  const l = layar[i] ?? {judul: '', menu: []};
  const W = 960, H = 690, skala = Math.min((width - 60) / W, (height - 210) / H, 1.3);
  const ySasar = 160 + ((l.ketuk ?? 1) - 1) * 104 + 46;
  const geser = interpolate(lokal, [bagi * 0.1, bagi * 0.55], [0, 1], clamp);
  const x = 860 - 300 * geser, y = 560 + (ySasar - 560) * geser;
  const klik = lokal > bagi * 0.6;
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{width: W * skala, height: H * skala, translate: `0px ${(1 - muncul(0)) * 200}px`}}>
        <div style={{position: 'relative', width: W, height: H, transform: `scale(${skala})`, transformOrigin: 'top left'}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: 0, height: 630, borderRadius: 28, background: '#1b1917', padding: 18, boxSizing: 'border-box'}}>
            <div style={{width: '100%', height: '100%', background: KERTAS, color: TINTA, borderRadius: 12}} />
          </div>
          <div style={{position: 'absolute', left: 48, right: 48, top: 18, height: 104, background: '#2a2622', color: KERTAS, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: t.judul, fontSize: 48, borderRadius: '12px 12px 0 0'}}><span dir="auto">{l.judul}</span></div>
          {l.menu.slice(0, 4).map((m, j) => {
            const kena = klik && j === (l.ketuk ?? 1) - 1;
            return (
              <div key={j} style={{position: 'absolute', left: 74, right: 74, top: 160 + j * 104, height: 92, borderRadius: 16, display: 'flex', alignItems: 'center', padding: '0 30px', fontSize: 46, fontWeight: 800, color: kena ? '#fff' : TINTA, background: kena ? MERAH : '#ece7da'}}><span dir="auto">{m}</span></div>
            );
          })}
          <div style={{position: 'absolute', left: 0, right: 0, top: 630, height: 44, background: '#8d877c', borderRadius: '4px 4px 40px 40px'}} />
          <svg width={70} height={90} viewBox="0 0 14 18" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
            <path d="M0 0 V15 L4 11.5 L6.5 17 L9 16 L6.5 10.5 H12 Z" fill="#fff" stroke={TINTA} strokeWidth={1.2} />
          </svg>
        </div>
      </div>
    </Bingkai>
  );
};

// pintasan keyboard: tombol ditekan berurutan lalu hasilnya muncul
export const Tombol: React.FC<P> = ({a, t, dur}) => {
  const {f, width} = usePas();
  const tombol: string[] = (a.tombol ?? []).slice(0, 3);
  const jeda = (dur * 0.5) / Math.max(1, tombol.length);
  const s = Math.min(1, (width - 60) / 960);
  const hasil = spring({frame: f - tombol.length * jeda - 4, fps: 30, config: {damping: 12}});
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{display: 'flex', gap: 24 * s, alignItems: 'center', justifyContent: 'center'}}>
        {tombol.map((k, i) => {
          const tekan = f > i * jeda + 6;
          return (
            <React.Fragment key={i}>
              {i ? <span style={{fontSize: 72 * s, fontWeight: 800}}>+</span> : null}
              <div style={{minWidth: 210 * s, height: 210 * s, padding: `0 ${24 * s}px`, borderRadius: 30 * s, display: 'grid', placeItems: 'center', fontSize: 66 * s, fontWeight: 800, color: tekan ? '#fff' : TINTA, background: tekan ? MERAH : KERTAS, border: `${5 * s}px solid ${TINTA}`, boxShadow: `0 ${(tekan ? 4 : 18) * s}px 0 ${TINTA}`, translate: `0px ${(tekan ? 14 : 0) * s}px`}}>{k}</div>
            </React.Fragment>
          );
        })}
      </div>
      {a.hasil ? <div dir="auto" style={{marginTop: 70, fontSize: 56, fontWeight: 800, textAlign: 'center', opacity: hasil, scale: String(0.8 + 0.2 * hasil)}}>{a.hasil}</div> : null}
    </Bingkai>
  );
};
