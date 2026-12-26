// Mode promosi "Kasus Kebutuhan": gejala, kriteria (edukasi), produk asli, uji kecocokan, jujur, ajakan.
// Foto/video barang TIDAK diberi filter apa pun: platform mewajibkan tampilan barang sama dengan aslinya.
import React from 'react';
import {Img, OffthreadVideo, interpolate, staticFile} from 'remotion';
import p from './proyek.json';
import {Bingkai, Tokoh, usePas} from './detektif';
import type {Tema} from './tema';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MERAH = '#8e1b12', HIJAU = '#2f5d46', KUNING = '#8a5a00', TINTA = '#1d1a16', KERTAS = '#fbfaf5';
type P = {a: any; t: Tema; dur: number};
export const JENIS_PROMO = ['produk', 'gejala', 'kriteria', 'cocok', 'jujur', 'ajakan'];
const kartu: React.CSSProperties = {background: KERTAS, color: TINTA, border: `3px solid ${TINTA}`, borderRadius: 12, boxShadow: '8px 8px 0 rgba(26,23,20,.18)', boxSizing: 'border-box'};
const jepit = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

const Barang: React.FC<{a: any; w: number; h: number}> = ({a, w, h}) => {
  const gaya: React.CSSProperties = {width: '100%', height: '100%', objectFit: a.pas === 'penuh' ? 'cover' : 'contain'};
  return (
    <div style={{...kartu, width: w, height: h, padding: 14, background: '#ffffff', overflow: 'hidden', flex: 'none'}}>
      {/\.(mp4|webm|mov)$/i.test(a.file) ? <OffthreadVideo muted src={staticFile(a.file)} style={gaya} /> : <Img src={staticFile(a.file)} style={gaya} />}
    </div>
  );
};

// baris yang muncul bergiliran; semua selesai pada 65% durasi adegan
const useGiliran = (n: number, dur: number) => {
  const {f, muncul} = usePas();
  const jeda = Math.max(8, Math.floor((dur * 0.65 - 10) / Math.max(1, n)));
  return {f, jeda, s: (i: number) => muncul(10 + i * jeda), tiba: (i: number) => 10 + i * jeda};
};
const masuk = (s: number): React.CSSProperties => ({opacity: Math.min(1, s), translate: `${(1 - s) * -50}px 0px`});

const Gejala: React.FC<P> = ({a, t, dur}) => {
  const {width} = usePas();
  const butir: string[] = (a.butir ?? []).slice(0, 4);
  const {f, s, tiba} = useGiliran(butir.length, dur);
  return (
    <Bingkai t={t} judul={a.teks}>
      {butir.map((b, i) => {
        const g = interpolate(f, [tiba(i) + 6, tiba(i) + 14], [0, 1], clamp);
        return (
          <div key={i} style={{...kartu, ...masuk(s(i)), width: Math.min(width - 16, 900), display: 'flex', alignItems: 'center', gap: 26, padding: '26px 30px', marginTop: i ? 26 : 0}}>
            <svg width={72} height={72} viewBox="0 0 72 72" style={{flex: 'none'}}>
              <rect x={4} y={4} width={64} height={64} rx={8} fill="none" stroke={TINTA} strokeWidth={6} />
              <path d="M16 38L31 53L62 14" fill="none" stroke={MERAH} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} />
            </svg>
            <span dir="auto" style={{fontSize: 52, fontWeight: 800, lineHeight: 1.25, textAlign: 'left', flex: 1}}>{b}</span>
          </div>
        );
      })}
      {a.sub ? <div dir="auto" style={{fontSize: 48, fontWeight: 800, color: MERAH, marginTop: 40, textAlign: 'center', opacity: s(butir.length)}}>{a.sub}</div> : null}
    </Bingkai>
  );
};

const Kriteria: React.FC<P> = ({a, t, dur}) => {
  const {width} = usePas();
  const poin: {teks: string; sebab?: string}[] = (a.poin ?? []).slice(0, 3);
  const {s} = useGiliran(poin.length, dur);
  return (
    <Bingkai t={t} judul={a.teks}>
      {poin.map((x, i) => (
        <div key={i} style={{...kartu, ...masuk(s(i)), width: Math.min(width - 16, 900), display: 'flex', alignItems: 'center', gap: 28, padding: '26px 30px', marginTop: i ? 28 : 0, textAlign: 'left'}}>
          <span style={{flex: 'none', width: 82, height: 82, borderRadius: 99, background: HIJAU, color: KERTAS, display: 'grid', placeItems: 'center', fontFamily: t.judul, fontWeight: 800, fontSize: 48}}>{i + 1}</span>
          <div style={{flex: 1}}>
            <div dir="auto" style={{fontSize: 54, fontWeight: 800, lineHeight: 1.2}}>{x.teks}</div>
            {x.sebab ? <div dir="auto" style={{fontSize: 42, fontWeight: 500, lineHeight: 1.3, marginTop: 8}}>{x.sebab}</div> : null}
          </div>
        </div>
      ))}
    </Bingkai>
  );
};

const Produk: React.FC<P> = ({a, t, dur}) => {
  const {width, height, muncul} = usePas();
  const butir: string[] = (a.butir ?? []).slice(0, 3);
  const {s} = useGiliran(butir.length, dur);
  const w = Math.min(width - 24, 900);
  const h = jepit(height - (a.teks ? 140 : 0) - butir.length * 108 - 40, 360, 820);
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{scale: String(0.9 + 0.1 * Math.min(1, muncul(0)))}}><Barang a={a} w={w} h={h} /></div>
      {butir.map((b, i) => (
        <div key={i} style={{...kartu, ...masuk(s(i)), width: w, display: 'flex', alignItems: 'center', gap: 20, padding: '14px 26px', marginTop: 22}}>
          <span style={{width: 18, height: 18, rotate: '45deg', background: MERAH, flex: 'none'}} />
          <span dir="auto" style={{fontSize: 46, fontWeight: 800, lineHeight: 1.2, textAlign: 'left', flex: 1}}>{b}</span>
        </div>
      ))}
      {a.sub ? <div dir="auto" style={{fontSize: 42, fontWeight: 600, marginTop: 22, textAlign: 'center'}}>{a.sub}</div> : null}
    </Bingkai>
  );
};

const HASIL: Record<string, [string, string, string]> = {ya: ['✓', 'YA', HIJAU], tidak: ['✕', 'TIDAK', MERAH], cek: ['?', 'CEK DULU', KUNING]};
const Cocok: React.FC<P> = ({a, t, dur}) => {
  const {width, height} = usePas();
  const poin: {teks: string; hasil: string}[] = (a.poin ?? []).slice(0, 4);
  const {f, s, tiba} = useGiliran(poin.length, dur);
  const w = Math.min(width - 16, 900);
  const h = jepit(height - (a.teks ? 140 : 0) - poin.length * 130 - 40, 220, 460);
  return (
    <Bingkai t={t} judul={a.teks}>
      {a.file ? <div style={{marginBottom: 30}}><Barang a={a} w={w * 0.7} h={h} /></div> : null}
      {poin.map((x, i) => {
        const [ikon, kata, warna] = HASIL[x.hasil] ?? HASIL.cek;
        const cap = interpolate(f, [tiba(i) + 8, tiba(i) + 16], [0, 1], clamp);
        return (
          <div key={i} style={{...kartu, ...masuk(s(i)), width: w, display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px', marginTop: i ? 22 : 0}}>
            <span dir="auto" style={{fontSize: 46, fontWeight: 800, lineHeight: 1.2, textAlign: 'left', flex: 1}}>{x.teks}</span>
            <span style={{flex: 'none', minWidth: 250, textAlign: 'center', padding: '10px 18px', borderRadius: 10, background: warna, color: '#fff', fontSize: 40, fontWeight: 800, opacity: cap, scale: String(1.6 - 0.6 * cap)}}>{ikon} {kata}</span>
          </div>
        );
      })}
    </Bingkai>
  );
};

const Jujur: React.FC<P> = ({a, t, dur}) => {
  const {width} = usePas();
  const {s} = useGiliran(2, dur);
  const kolom = (judul: string, isi: string[], warna: string, ikon: string, i: number) => (
    <div style={{...kartu, ...masuk(s(i)), width: Math.min(width - 16, 900), overflow: 'hidden', marginTop: i ? 36 : 0, textAlign: 'left'}}>
      <div style={{background: warna, color: '#fff', fontSize: 48, fontWeight: 800, padding: '14px 30px'}}>{ikon} {judul}</div>
      {isi.slice(0, 3).map((x, j) => <div key={j} dir="auto" style={{fontSize: 46, fontWeight: 700, lineHeight: 1.25, padding: '16px 30px'}}>• {x}</div>)}
    </div>
  );
  return (
    <Bingkai t={t} judul={a.teks}>
      {kolom('Cocok untuk', a.cocok ?? [], HIJAU, '✓', 0)}
      {kolom('Kurang cocok untuk', a.tidak ?? [], MERAH, '✕', 1)}
    </Bingkai>
  );
};

const HUBUNGAN: Record<string, string> = {
  affiliate: 'Konten affiliate: saya bisa dapat komisi',
  'toko-sendiri': 'Barang dijual oleh saya sendiri',
  endorse: 'Kerja sama berbayar',
};
const Ajakan: React.FC<P> = ({a, t}) => {
  const {f, width, height, muncul} = usePas();
  const pr: any = (p as any).promosi ?? {};
  const w = Math.min(width - 24, 900);
  const h = jepit(height - 480, 340, 560);
  return (
    <Bingkai t={t} judul={a.teks}>
      {a.file ? <Barang a={a} w={w * 0.75} h={h} /> : null}
      {a.sub ? <div dir="auto" style={{fontSize: 46, fontWeight: 700, lineHeight: 1.35, marginTop: 30, textAlign: 'center'}}>{a.sub}</div> : null}
      <div style={{marginTop: 34, background: MERAH, color: '#fff', borderRadius: 99, padding: '22px 52px', fontSize: 54, fontWeight: 800, textAlign: 'center', boxShadow: '8px 8px 0 rgba(26,23,20,.22)', scale: String(Math.min(1, muncul(8)) * (1 + 0.03 * Math.sin(f / 5)))}}><span dir="auto">{a.tombol}</span></div>
      <svg width={90} height={100} viewBox="0 0 90 100" style={{marginTop: 18, translate: `0px ${Math.abs(Math.sin(f / 7)) * 14}px`}}><path d="M45 6V84M14 54L45 90L76 54" fill="none" stroke={MERAH} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></svg>
      {HUBUNGAN[pr.hubungan] ? <div style={{fontSize: 40, fontWeight: 600, lineHeight: 1.3, marginTop: 10, width: w, textAlign: 'center'}}>{HUBUNGAN[pr.hubungan]}</div> : null}
    </Bingkai>
  );
};

const ADEGAN: Record<string, React.FC<P>> = {produk: Produk, gejala: Gejala, kriteria: Kriteria, cocok: Cocok, jujur: Jujur, ajakan: Ajakan};
export const PROMO: Record<string, React.FC<P>> = Object.fromEntries(Object.entries(ADEGAN).map(([nama, C]) => [nama, (x: P) => <Tokoh.Provider value={x.a}><C {...x} /></Tokoh.Provider>]));
