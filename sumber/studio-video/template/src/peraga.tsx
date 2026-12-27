// Adegan peragaan: gagasan tutorial ditunjukkan sebagai kejadian yang bergerak.
// ponsel (jari mengetuk menu), jaringan (penyusup di WiFi), sandi (uji kekuatan), pindai (tanda penipuan).
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import {Bingkai, Tokoh, usePas} from './detektif';
import type {Tema} from './tema';
import {Laptop, Tombol} from './perangkat';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MERAH = '#8e1b12', HIJAU = '#2f5d46', TINTA = '#1d1a16', KERTAS = '#fbfaf5';
type P = {a: any; t: Tema; dur: number};
const halus = {...clamp, easing: Easing.inOut(Easing.cubic)};

// tangan menunjuk; ujung telunjuk ada di (0,0)
const Jari: React.FC<{x: number; y: number; s: number; tekan: number}> = ({x, y, s, tekan}) => (
  <svg width={200 * s} height={300 * s} viewBox="-60 -6 200 300" style={{position: 'absolute', left: x - 60 * s, top: y - 6 * s, overflow: 'visible', scale: String(1 - 0.07 * tekan), transformOrigin: `${60 * s}px ${6 * s}px`, filter: `drop-shadow(0 ${(16 - 10 * tekan) * s}px ${14 * s}px rgba(20,12,6,.4))`, zIndex: 5}}>
    <path d="M-17 16 C-17 -5 17 -5 17 16 L19 92 C30 80 50 84 52 100 C62 92 80 98 80 114 C92 108 108 118 106 138 L102 196 C98 222 82 232 80 250 L2 250 C-2 222 -22 206 -44 166 C-58 142 -34 126 -18 148 Z" fill="#d9a883" stroke="#5a3421" strokeWidth={3} strokeLinejoin="round" />
    <path d="M19 92 V128 M52 100 V134 M80 114 V144" fill="none" stroke="#8f5a40" strokeWidth={3} strokeLinecap="round" />
    <path d="M-9 8 Q0 -1 9 8 L9 28 Q0 33 -9 28Z" fill="#f1cdb4" />
    <path d="M-2 244 H86 L92 292 H-8Z" fill="#eee9dd" stroke="#2a1d14" strokeWidth={3} />
    <path d="M-12 268 H96 L104 330 H-20Z" fill="#6b5a47" stroke="#2a1d14" strokeWidth={3} />
  </svg>
);

const Ponsel: React.FC<P> = ({a, t, dur}) => {
  const {f, u: uv, width, height, muncul} = usePas();
  const layar: {judul: string; menu: string[]; ketuk?: number}[] = a.layar ?? [];
  const n = Math.max(1, layar.length);
  // tinggi mengikuti jumlah baris (3 baris = skala ~1, teks 48 px; 4 baris ~40 px)
  const u = 1, W = 560, H = 236 + Math.max(3, ...layar.map((l) => Math.min(4, l.menu.length))) * 122;
  const maks = Math.max(460, Math.min(900, height - 210));
  const skala = Math.min(maks / H, (width - 60) / W, 1.3), tampil = H * skala;
  const bagi = (dur * 0.86) / n;
  const i = Math.min(n - 1, Math.floor(f / bagi));
  const lokal = f - i * bagi;
  const baris = 108 * u, atas = 196 * u;
  const pusat = (l: {ketuk?: number}) => atas + ((l.ketuk ?? 1) - 1) * (baris + 14 * u) + baris / 2;
  const dari = i ? pusat(layar[i - 1]) : H * 0.95;
  const y = interpolate(lokal, [bagi * 0.12, bagi * 0.52], [dari, pusat(layar[i] ?? {})], halus);
  const x = interpolate(lokal, [bagi * 0.12, bagi * 0.52], [i ? W * 0.62 : W * 0.9, W * 0.62], halus);
  const tekan = interpolate(lokal, [bagi * 0.55, bagi * 0.63, bagi * 0.73], [0, 1, 0], clamp);
  const riak = interpolate(lokal, [bagi * 0.62, bagi * 0.9], [0, 1], clamp);
  const selesai = spring({frame: f - n * bagi, fps: 30, config: {damping: 12}});
  const s = muncul(0);
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{width: W * skala, height: tampil, marginBottom: 24, translate: `0px ${(1 - s) * 260 * uv}px`}}>
      <div style={{position: 'relative', width: W, height: H, transform: `scale(${skala})`, transformOrigin: 'top left'}}>
        <div style={{position: 'absolute', inset: -18 * u, borderRadius: 74 * u, background: 'linear-gradient(135deg,#4a4742,#141210 45%,#35322e)', boxShadow: `0 ${24 * u}px ${48 * u}px rgba(20,12,6,.45), inset 0 0 0 ${3 * u}px rgba(255,255,255,.16)`}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: 56 * u, overflow: 'hidden', background: KERTAS, color: TINTA}}>
          {layar.map((l, k) => {
            const geser = k === 0 ? 0 : interpolate(f, [k * bagi - 7, k * bagi + 3], [1, 0], halus);
            if (geser >= 1) return null;
            return (
              <div key={k} style={{position: 'absolute', inset: 0, background: KERTAS, translate: `${geser * W}px 0px`}}>
                <div style={{height: 160 * u, background: '#2a2622', color: '#fbfaf5', display: 'flex', alignItems: 'flex-end', padding: `0 ${34 * u}px ${22 * u}px`, boxSizing: 'border-box', fontFamily: t.judul, fontSize: 52 * u}}><span dir="auto">{l.judul}</span></div>
                {l.menu.slice(0, 4).map((m, j) => {
                  const kena = k === i && j === (l.ketuk ?? 1) - 1 && lokal > bagi * 0.6;
                  return (
                    <div key={j} style={{position: 'absolute', left: 20 * u, right: 20 * u, top: atas + j * (baris + 14 * u), height: baris, borderRadius: 18 * u, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${26 * u}px`, fontSize: 48 * u, fontWeight: 800, lineHeight: 1.15, background: kena ? MERAH : '#ece8de', color: kena ? '#fff' : TINTA}}>
                      <span dir="auto">{m}</span><span style={{opacity: 0.55}}>›</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {riak > 0 && riak < 1 ? <div style={{position: 'absolute', left: x - 120 * u * riak, top: y - 120 * u * riak, width: 240 * u * riak, height: 240 * u * riak, borderRadius: '50%', border: `${8 * u}px solid ${MERAH}`, opacity: 1 - riak}} /> : null}
        </div>
        <div style={{position: 'absolute', top: 14 * u, left: W / 2 - 70 * u, width: 140 * u, height: 30 * u, borderRadius: 99, background: '#100e0c'}} />
        {f < n * bagi ? <Jari x={x} y={y} s={u * 1.05} tekan={tekan} /> : (
          <div style={{position: 'absolute', left: W / 2 - 110 * u, bottom: 50 * u, width: 220 * u, height: 220 * u, borderRadius: '50%', background: HIJAU, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 140 * u, fontWeight: 800, scale: String(selesai), boxShadow: `0 0 0 ${14 * u}px rgba(47,93,70,.25)`}}>✓</div>
        )}
      </div>
      </div>
    </Bingkai>
  );
};

const Alat: React.FC<{jenis: number; warna: string}> = ({jenis, warna}) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke={warna} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {jenis % 3 === 0 ? <><rect x={30} y={8} width={40} height={84} rx={9} /><path d="M43 80 H57" /></> : jenis % 3 === 1 ? <><rect x={18} y={20} width={64} height={46} rx={5} /><path d="M6 80 H94 L84 68 H16Z" /></> : <><rect x={8} y={16} width={84} height={54} rx={6} /><path d="M50 70 V84 M30 86 H70" /></>}
  </svg>
);

const Jaringan: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, height, muncul} = usePas();
  const butir: string[] = (a.butir ?? []).slice(0, 4);
  const asing = (a.penyusup ?? butir.length) - 1;
  const W = Math.min(width, 940), H = Math.max(530, Math.min(720, height - 190));
  const c = [W / 2, H / 2];
  const posisi = butir.map((_, i) => [[165, 115], [W - 165, 115], [165, H - 140], [W - 165, H - 140]][i]);
  const ketahuan = dur * 0.4, putus = dur * 0.68;
  const sorot = interpolate(f, [ketahuan - 14, ketahuan], [0, 1], halus);
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{position: 'relative', width: W, height: H}}>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[0, 1, 2].map((k) => { const q = ((f + k * 16) % 48) / 48; return <circle key={k} cx={c[0]} cy={c[1]} r={(80 + q * 240) * u} fill="none" stroke={TINTA} strokeWidth={3 * u} opacity={(1 - q) * 0.3} />; })}
          {posisi.map(([x, y], i) => {
            const jahat = i === asing && f > ketahuan, mati = i === asing && f > putus;
            const g = interpolate(f, [6 + i * 6, 18 + i * 6], [0, 1], clamp);
            return (
              <g key={i}>
                <line x1={c[0]} y1={c[1]} x2={c[0] + (x - c[0]) * g} y2={c[1] + (y - c[1]) * g} stroke={jahat ? MERAH : TINTA} strokeWidth={(jahat ? 8 : 4) * u} strokeDasharray={`${16 * u} ${12 * u}`} strokeDashoffset={-f * 3 * u} opacity={mati ? 0.18 : 0.7} />
                {!mati && g === 1 ? [0, 0.5].map((o) => { const q = (f / 26 + o + i * 0.17) % 1, r = jahat ? q : 1 - q; return <circle key={o} cx={c[0] + (x - c[0]) * r} cy={c[1] + (y - c[1]) * r} r={11 * u} fill={jahat ? MERAH : HIJAU} />; }) : null}
                {mati ? <path d="M-30 -30 L30 30 M30 -30 L-30 30" transform={`translate(${(c[0] + x) / 2} ${(c[1] + y) / 2}) scale(${u * muncul(putus)})`} stroke={MERAH} strokeWidth={16} strokeLinecap="round" /> : null}
              </g>
            );
          })}
          <g transform={`translate(${c[0]} ${c[1]}) scale(${u * 1.3 * muncul(0)})`}>
            <path d="M-50 -20 L-68 -110 M50 -20 L68 -110" stroke={TINTA} strokeWidth={14} strokeLinecap="round" />
            <rect x={-95} y={-30} width={190} height={78} rx={18} fill="#2a2622" />
            {[-55, -18, 19, 56].map((x, i) => <circle key={x} cx={x} cy={10} r={9} fill={Math.floor(f / 5 + i * 1.7) % 3 ? '#7fd29b' : '#3d5b47'} />)}
          </g>
        </svg>
        {butir.map((b, i) => {
          const jahat = i === asing && f > ketahuan;
          const getar = jahat && f < putus ? Math.sin(f * 1.6) * 6 * u : 0;
          return (
            <div key={i} style={{position: 'absolute', left: posisi[i][0] - 160 * u + getar, top: posisi[i][1] - 110 * u, width: 320 * u, textAlign: 'center', scale: String(muncul(8 + i * 6))}}>
              <div style={{width: 176 * u, height: 176 * u, margin: '0 auto', padding: 28 * u, boxSizing: 'border-box', borderRadius: '50%', background: jahat ? MERAH : KERTAS, border: `${4 * u}px solid ${TINTA}`, boxShadow: `${7 * u}px ${7 * u}px 0 rgba(26,23,20,.2)`}}><Alat jenis={i} warna={jahat ? '#fff' : TINTA} /></div>
              <div dir="auto" style={{fontSize: 48 * u, fontWeight: 800, color: jahat ? MERAH : TINTA, marginTop: 10 * u, lineHeight: 1.2, textShadow: `0 0 ${8 * u}px #f0ede6, 0 0 ${8 * u}px #f0ede6, 0 0 ${16 * u}px #f0ede6`}}>{b}</div>
            </div>
          );
        })}
        {posisi[asing] ? <div style={{position: 'absolute', left: posisi[asing][0] + 40 * u, top: posisi[asing][1] - 130 * u, fontFamily: t.judul, fontSize: 96 * u, color: MERAH, scale: String(sorot), rotate: `${Math.sin(f / 4) * 8}deg`}}>?</div> : null}
      </div>
    </Bingkai>
  );
};

const Sandi: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, muncul} = usePas();
  const lemah = String(a.lemah ?? '123456'), kuat = String(a.kuat ?? 'Kopi-Hujan-7-Lentera');
  const ganti = dur * 0.45;
  const baru = f >= ganti;
  const teks = baru ? kuat.slice(0, Math.floor(interpolate(f, [ganti + 6, dur * 0.76], [0, kuat.length], clamp))) : lemah.slice(0, Math.floor(interpolate(f, [8, dur * 0.25], [0, lemah.length], clamp)));
  const isi = baru ? interpolate(f, [ganti + 6, dur * 0.78], [0, 1], clamp) : interpolate(f, [dur * 0.24, dur * 0.34], [0, 0.22], clamp);
  const warna = isi > 0.75 ? HIJAU : isi > 0.45 ? '#9a6b14' : MERAH;
  const goyang = !baru && f > dur * 0.33 ? Math.sin(f * 1.8) * 12 * u * interpolate(f, [dur * 0.33, ganti], [1, 0], clamp) : 0;
  const aman = isi > 0.95;
  return (
    <Bingkai t={t} judul={a.teks}>
      <svg viewBox="0 0 200 210" width={230 * u} height={242 * u} style={{overflow: 'visible', translate: `${goyang}px 0px`}}>
        <path d={aman ? 'M55 100 V66 C55 6 145 6 145 66 V100' : 'M55 100 V66 C55 6 145 6 145 66 V70'} fill="none" stroke="#4a4742" strokeWidth={22} strokeLinecap="round" />
        <rect x={26} y={92} width={148} height={112} rx={20} fill={warna} />
        <rect x={26} y={92} width={148} height={40} rx={20} fill="#fff" opacity={0.14} />
        <circle cx={100} cy={138} r={17} fill={KERTAS} /><path d="M92 146 H108 L113 180 H87Z" fill={KERTAS} />
      </svg>
      <div style={{width: Math.min(width - 40, 900), marginTop: 30 * u, scale: String(0.85 + 0.15 * muncul(0)), translate: `${goyang}px 0px`}}>
        <div style={{background: KERTAS, color: TINTA, border: `${4 * u}px solid ${warna}`, borderRadius: 18 * u, padding: `${28 * u}px ${32 * u}px`, fontSize: Math.min(62, 1250 / Math.max(12, (baru ? kuat : lemah).length)) * u, fontWeight: 800, minHeight: 92 * u, whiteSpace: 'nowrap', textAlign: 'left'}}>
          {teks}<span style={{color: MERAH, opacity: Math.floor(f / 8) % 2 ? 0 : 1}}>|</span>
        </div>
        <div style={{display: 'flex', gap: 12 * u, marginTop: 24 * u}}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{flex: 1, height: 26 * u, borderRadius: 99, background: '#d8d3c6', overflow: 'hidden'}}><div style={{width: `${Math.max(0, Math.min(1, isi * 4 - i)) * 100}%`, height: '100%', background: warna}} /></div>)}
        </div>
        <div style={{textAlign: 'center', fontFamily: t.judul, fontSize: 72 * u, color: warna, marginTop: 20 * u}}>{aman ? 'KUAT' : baru ? '…' : f > dur * 0.33 ? 'MUDAH DITEBAK' : '\u00a0'}</div>
      </div>
    </Bingkai>
  );
};

const Pindai: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, muncul} = usePas();
  const pesan = String(a.pesan ?? '');
  const tanda: string[] = (a.tanda ?? []).slice(0, 4).filter((x: string) => pesan.includes(x));
  const mulai = dur * 0.2, langkah = (dur * 0.45) / Math.max(1, tanda.length);
  const potong: {s: string; k: number}[] = [];
  let sisa = pesan;
  tanda.map((s, k) => ({s, k, at: pesan.indexOf(s)})).sort((x, y) => x.at - y.at).forEach(({s, k}) => {
    const at = sisa.indexOf(s);
    if (at < 0) return;
    potong.push({s: sisa.slice(0, at), k: -1}, {s, k});
    sisa = sisa.slice(at + s.length);
  });
  potong.push({s: sisa, k: -1});
  const ketemu = tanda.filter((_, k) => f >= mulai + k * langkah).length;
  const garis = interpolate(f, [6, dur * 0.68], [0, 1], clamp);
  const vonis = muncul(Math.floor(dur * 0.7));
  const s = muncul(0);
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{position: 'relative', width: Math.min(width - 40, 900), translate: `${(1 - s) * -400 * u}px 0px`, rotate: '-1deg'}}>
        <div style={{position: 'relative', overflow: 'hidden', background: KERTAS, color: TINTA, textAlign: 'left', borderRadius: 26 * u, border: `${3 * u}px solid rgba(26,23,20,.7)`, boxShadow: `${9 * u}px ${9 * u}px 0 rgba(26,23,20,.18)`, padding: 40 * u}}>
          <div dir="auto" style={{fontSize: 40 * u, fontWeight: 800, color: '#6b645a', marginBottom: 20 * u}}>{a.pengirim ?? 'Nomor tak dikenal'}</div>
          <div dir="auto" style={{fontSize: 48 * u, lineHeight: 1.65, fontWeight: 500}}>
            {potong.map((x, i) => x.k < 0 ? <span key={i}>{x.s}</span> : (
              <span key={i} style={{fontWeight: 800, color: f >= mulai + x.k * langkah ? MERAH : TINTA, backgroundImage: 'linear-gradient(rgba(142,27,18,.18), rgba(142,27,18,.18))', backgroundRepeat: 'no-repeat', backgroundSize: `${interpolate(f - (mulai + x.k * langkah), [0, 10], [0, 100], clamp)}% 100%`}}>{x.s}</span>
            ))}
          </div>
          {garis < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: `${(Math.sin(garis * Math.PI * 3 - Math.PI / 2) + 1) * 50}%`, height: 8 * u, background: MERAH, opacity: 0.55, boxShadow: `0 0 ${36 * u}px ${14 * u}px rgba(142,27,18,.3)`}} /> : null}
        </div>
        <div style={{position: 'absolute', right: -6 * u, bottom: -44 * u, border: `${8 * u}px double ${MERAH}`, background: KERTAS, color: MERAH, fontFamily: t.judul, fontSize: 56 * u, padding: `${6 * u}px ${22 * u}px`, rotate: '-7deg', scale: String(2.2 - 1.2 * vonis), opacity: Math.min(1, vonis)}}>{a.cap ?? 'PENIPUAN'}</div>
      </div>
      <div style={{marginTop: 84 * u, fontFamily: t.judul, fontSize: 56 * u, color: MERAH, opacity: ketemu ? 1 : 0}}>Tanda bahaya: {ketemu}</div>
    </Bingkai>
  );
};

// sinyal: router pindah dari lemari (salah) ke tengah rumah (benar); HP di ujung rumah menunjukkan hasilnya
const Sinyal: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, height, muncul} = usePas();
  const k = 1;
  const W = Math.min(width - 30, 930), H = Math.max(280, Math.min(520, height - 440));
  const pindah = interpolate(f, [dur * 0.45, dur * 0.62], [0, 1], halus);
  const baik = pindah > 0.95;
  const rx = interpolate(pindah, [0, 1], [W * 0.17, W * 0.5]), ry = H * 0.7;
  const batang = baik ? 1 + Math.floor(interpolate(f, [dur * 0.62, dur * 0.76], [0, 3], clamp)) : 1;
  const kartu = (ok: boolean, isi: string, tunda: number) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 24 * u, width: W, marginTop: 22 * u, padding: `${24 * u}px ${32 * u}px`, boxSizing: 'border-box', borderRadius: 10 * u, background: ok ? HIJAU : MERAH, color: '#fff', textAlign: 'left', fontSize: 56 * u, fontWeight: 800, lineHeight: 1.25, border: `${3 * u}px solid rgba(26,23,20,.55)`, boxShadow: `${8 * u}px ${8 * u}px 0 rgba(26,23,20,.22)`, scale: String(muncul(tunda)), opacity: !ok && baik ? 0.55 : 1}}>
      <span style={{fontSize: 72 * u}}>{ok ? '✓' : '✕'}</span><span dir="auto">{isi}</span>
    </div>
  );
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{width: W * k, height: H * k}}>
        <svg width={W} height={H} style={{overflow: 'visible', scale: String(k), transformOrigin: 'top left'}}>
          <path d={`M${W * 0.02} ${H * 0.3}L${W * 0.5} 0L${W * 0.98} ${H * 0.3}V${H}H${W * 0.02}Z`} fill={KERTAS} stroke={TINTA} strokeWidth={7 * u} strokeLinejoin="round" />
          <clipPath id="rumah"><rect x={W * 0.02} y={H * 0.12} width={W * 0.96} height={H * 0.88} /></clipPath>
          <g clipPath="url(#rumah)">
            {[0, 1, 2].map((i) => { const q = ((f + i * 16) % 48) / 48; return <circle key={i} cx={rx} cy={ry} r={interpolate(pindah, [0, 1], [40 + q * 80, 60 + q * 520]) * u} fill="none" stroke={baik ? HIJAU : MERAH} strokeWidth={9 * u} opacity={(1 - q) * 0.75} />; })}
          </g>
          {/* lemari memudar saat router dikeluarkan */}
          <g opacity={1 - pindah * 0.65}>
            <rect x={W * 0.07} y={H * 0.45} width={W * 0.2} height={H * 0.55} fill="none" stroke="#6b5a47" strokeWidth={12 * u} />
            <path d={`M${W * 0.27} ${H * 0.45}V${H}`} stroke="#6b5a47" strokeWidth={22 * u} />
          </g>
          <g transform={`translate(${rx} ${ry}) scale(${u * 1.1 * muncul(0)})`}>
            <path d="M-40 -12 L-56 -84 M40 -12 L56 -84" stroke={TINTA} strokeWidth={12} strokeLinecap="round" />
            <rect x={-72} y={-20} width={144} height={58} rx={14} fill="#2a2622" />
            {[-36, 0, 36].map((x) => <circle key={x} cx={x} cy={9} r={8} fill="#7fd29b" />)}
          </g>
          <g transform={`translate(${W * 0.83} ${H * 0.68}) scale(${u * muncul(4)})`}>
            <rect x={-58} y={-100} width={116} height={200} rx={22} fill="#2a2622" />
            <rect x={-46} y={-80} width={92} height={158} rx={8} fill={KERTAS} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-36 + i * 20} y={34 - i * 24} width={13} height={22 + i * 24} rx={3} fill={i < batang ? (baik ? HIJAU : MERAH) : '#d8d3c6'} />)}
          </g>
        </svg>
      </div>
      {kartu(false, String(a.salah ?? ''), 8)}
      {kartu(true, String(a.benar ?? ''), Math.floor(dur * 0.6))}
    </Bingkai>
  );
};

const ADEGAN: Record<string, React.FC<P>> = {sinyal: Sinyal, ponsel: Ponsel, jaringan: Jaringan, sandi: Sandi, pindai: Pindai, laptop: Laptop, tombol: Tombol};
export const PERAGA: Record<string, React.FC<P>> = Object.fromEntries(Object.entries(ADEGAN).map(([nama, C]) => [nama, (x: P) => <Tokoh.Provider value={x.a}><C {...x} /></Tokoh.Provider>]));
