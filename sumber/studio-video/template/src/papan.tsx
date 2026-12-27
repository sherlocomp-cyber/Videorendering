// Gaya "papan" (bawaan): meja bukti detektif SHERLOCOMP, kolase kertas berlapis dengan kedalaman 3D.
// Kertas kraft, sobekan koran dan peta, pita kuning, paku kuningan, benang merah, potongan stiker.
// Semua digambar kode (asli). Gerak halus agar nyaman ditonton; huruf selalu di atas kertas terang.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import type {Tema} from './tema';
import {BUTIR} from './tekstur';
import {Ruang, useRuang} from './tata';
import {kamera as gerakKamera} from './kamera';
import {pakaiSelam, titikFokus} from './selam';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TINTA = '#1c1712', MERAH = '#a81f17', KREM = '#f7f0df';
const CAP = '"Bebas Neue", Cairo, sans-serif';

export const papanAktif = (x: any) => x.sinema !== false && x.gaya !== 'pena';

export const TEMA_PAPAN: Tema = {
  latar: KREM, latar2: '#efe4c8', teks: TINTA, aksen: MERAH,
  judul: '"Playfair Display", Cairo, serif', isi: 'Montserrat, Cairo, sans-serif', motif: '',
};

// warna pita penanda mengikuti mode
const PITA: Record<string, string> = {investigasi: '#e3a624', tutorial: '#3d7fa6', edukasi: '#4f8a63', hikmah: '#c08a2c', promosi: '#dd7429'};
const pita = () => PITA[(p as any).mode] ?? PITA.investigasi;

// Potongan stiker: garis tepi kertas, lapisan merah bergeser, lalu bayangan jatuh
export const stiker = (u: number) => {
  const g = 5 * u;
  return `drop-shadow(${g}px ${-g}px 0 ${KREM}) drop-shadow(${-g}px ${g}px 0 ${KREM}) drop-shadow(${8 * u}px ${12 * u}px 0 rgba(150,28,20,.85))`;
};

// tepi sobek: poligon persen dengan gerigi kecil dalam piksel
const sobek = (benih: string, g = 9, n = 22) => {
  const j = (k: string, i: number) => (random(`${benih}${k}${i}`) * g).toFixed(1);
  const t: string[] = [];
  for (let i = 0; i <= n; i++) t.push(`${((i / n) * 100).toFixed(2)}% ${j('a', i)}px`);
  for (let i = 1; i <= n; i++) t.push(`calc(100% - ${j('b', i)}px) ${((i / n) * 100).toFixed(2)}%`);
  for (let i = n - 1; i >= 0; i--) t.push(`${((i / n) * 100).toFixed(2)}% calc(100% - ${j('c', i)}px)`);
  for (let i = n - 1; i >= 1; i--) t.push(`${j('d', i)}px ${((i / n) * 100).toFixed(2)}%`);
  return `polygon(${t.join(',')})`;
};

export const Paku: React.FC<{d?: number; style?: React.CSSProperties}> = ({d = 46, style}) => (
  <div style={{position: 'absolute', width: d, height: d, borderRadius: '50%', background: 'radial-gradient(circle at 34% 30%, #fff3c4 0%, #d5a84a 28%, #8d6420 70%, #5d3f10 100%)',
    boxShadow: `${d * 0.16}px ${d * 0.3}px ${d * 0.22}px rgba(30,18,4,.45)`, ...style}} />
);

const Selotip: React.FC<{style: React.CSSProperties}> = ({style}) => (
  <div style={{position: 'absolute', width: 150, height: 48, background: 'rgba(233,214,160,.72)', boxShadow: '0 2px 5px rgba(60,40,10,.2)', clipPath: sobek(`s${style.rotate}`, 7, 8), ...style}} />
);

// Cap bundar / persegi yang "dihantamkan"
export const Cap: React.FC<{teks: string; warna?: string; mulai?: number; ukuran?: number; style?: React.CSSProperties}> = ({teks, warna = MERAH, mulai = 0, ukuran = 64, style}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [mulai, mulai + 8], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  if (!s) return null;
  return (
    <div style={{position: 'absolute', fontFamily: CAP, fontSize: ukuran, letterSpacing: ukuran * 0.06, lineHeight: 1, color: warna, background: KREM, border: `${ukuran * 0.09}px double ${warna}`,
      padding: `${ukuran * 0.14}px ${ukuran * 0.34}px ${ukuran * 0.06}px`, whiteSpace: 'nowrap', boxShadow: '4px 10px 14px rgba(45,28,8,.3)', opacity: s, scale: String(2.2 - 1.2 * s), rotate: '-7deg', ...style}}>{teks}</div>
  );
};

// Lembar bukti: kertas sobek krem berlapis merah, dipaku; jatuh ke papan dalam 3D.
// Isi di dalamnya menerima ukuran ruang yang sudah dikurangi tepi kertas, jadi tetap pas.
export const Lembar: React.FC<{benih: string; label?: string; cap?: string; capMulai?: number; capWarna?: string; children: React.ReactNode}> = ({benih, label, cap, capMulai = 20, capWarna, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = useRuang();
  const tepiX = 40, tepiY = 50;
  const jatuh = spring({frame: f - 2, fps, config: {damping: 16, mass: 0.7}});
  const paku = spring({frame: f - 11, fps, config: {damping: 11, mass: 0.4}});
  const sisa = 1 - Math.min(1, jatuh);
  const miring = (random(benih) - 0.5) * 1.1;
  return (
    <div style={{width: r.w, perspective: 1600, padding: '34px 0 30px', boxSizing: 'border-box'}}>
      <div style={{position: 'relative', width: r.w - 24, margin: '0 auto', transformOrigin: '50% 0%', opacity: Math.min(1, jatuh * 3),
        transform: `translateY(${-50 * sisa}px) rotateX(${24 * sisa}deg) rotate(${miring + sisa * 3}deg) scale(${1 + 0.08 * sisa})`,
      }}>
        <div style={{position: 'absolute', inset: 0, background: `rgba(45,28,8,${0.2 - 0.08 * sisa})`, clipPath: sobek(benih + 's', 11), translate: `${14 + 16 * sisa}px ${24 + 34 * sisa}px`}} />
        <div style={{position: 'absolute', inset: 0, background: 'rgba(45,28,8,.13)', clipPath: sobek(benih + 's2', 9), translate: '6px 32px', scale: '1.012'}} />
        <div style={{position: 'absolute', inset: '8px -9px -9px 9px', background: MERAH, clipPath: sobek(benih + 'm', 11), rotate: `${miring * -0.9}deg`}} />
        <div style={{position: 'relative', background: KREM, clipPath: sobek(benih), padding: `${tepiY}px ${tepiX}px`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', inset: 0, backgroundImage: BUTIR, opacity: 0.18}} />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(145deg, rgba(255,255,255,.5) 0%, rgba(255,255,255,0) 38%, rgba(96,66,20,0) 66%, rgba(96,66,20,.11) 100%)'}} />
          <div style={{position: 'absolute', inset: 22, border: '2px solid rgba(28,23,18,.22)'}} />
          <Ruang.Provider value={{w: r.w - 24 - tepiX * 2, h: r.h - tepiY * 2 - 64}}>
            <div style={{position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{children}</div>
          </Ruang.Provider>
        </div>
        <Selotip style={{left: -34, top: 2, rotate: '-38deg'}} />
        <Selotip style={{right: -34, top: 2, rotate: '38deg'}} />
        <Paku d={52} style={{left: '50%', marginLeft: -26, top: -20, scale: String(2 - paku), opacity: Math.min(1, paku * 2)}} />
        {label ? <div style={{position: 'absolute', left: 30, bottom: -26, fontFamily: CAP, fontSize: 40, letterSpacing: 3, color: KREM, background: TINTA, padding: '8px 24px 3px', rotate: '-2.5deg', boxShadow: '4px 8px 12px rgba(45,28,8,.35)', opacity: paku}}>{label}</div> : null}
        {cap ? <Cap teks={cap} warna={capWarna} mulai={capMulai} ukuran={58} style={label ? {right: 14, bottom: -30} : {left: 14, bottom: -30}} /> : null}
      </div>
    </div>
  );
};

const robek = (benih: string, pts: [number, number][], g: number) => {
  let d = '';
  pts.forEach(([x, y], i) => {
    const [x2, y2] = pts[(i + 1) % pts.length];
    for (let k = 0; k < 8; k++) {
      const q = k / 8;
      d += `${d ? 'L' : 'M'}${(x + (x2 - x) * q + (random(`${benih}${i}x${k}`) - 0.5) * g).toFixed(0)} ${(y + (y2 - y) * q + (random(`${benih}${i}y${k}`) - 0.5) * g).toFixed(0)}`;
    }
  });
  return d + 'Z';
};

// sobekan peta: jalan dan blok kota
const Peta: React.FC<{id: string; pts: [number, number][]; u: number}> = ({id, pts, u}) => {
  const d = robek(id, pts, 26 * u);
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  return (
    <g>
      <path d={d} fill="rgba(45,28,8,.25)" transform={`translate(${5 * u} ${14 * u})`} />
      <path d={d} fill="#e6d7b4" stroke="#fbf6e8" strokeWidth={9 * u} />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`} stroke="#6f5a38" fill="none" opacity={0.55}>
        {Array.from({length: 26}, (_, i) => {
          const r = (k: string) => random(`${id}j${i}${k}`);
          const ax = x0 + r('a') * w, ay = y0 + r('b') * h;
          return <path key={i} d={`M${ax - w * 0.4} ${ay + (r('c') - 0.5) * h * 0.5}Q${ax} ${ay} ${ax + w * 0.4} ${ay + (r('d') - 0.5) * h * 0.5}`} strokeWidth={(i < 3 ? 7 : i < 9 ? 3 : 1.3) * u} />;
        })}
      </g>
    </g>
  );
};

// sobekan koran: kolom "huruf" berupa garis
const Koran: React.FC<{id: string; pts: [number, number][]; u: number}> = ({id, pts, u}) => {
  const d = robek(id, pts, 22 * u);
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  const kol = 150 * u;
  return (
    <g>
      <path d={d} fill="rgba(45,28,8,.25)" transform={`translate(${5 * u} ${14 * u})`} />
      <path d={d} fill="#ede4cd" stroke="#fbf6e8" strokeWidth={8 * u} />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`} stroke="#3b3123" opacity={0.5}>
        {Array.from({length: Math.ceil(w / kol) + 1}, (_, k) => Array.from({length: Math.ceil(h / (15 * u))}, (_, j) => (
          <path key={`${k}-${j}`} d={`M${x0 + k * kol + 14 * u} ${y0 + j * 15 * u + 12 * u}h${(kol - 28 * u) * (random(`${id}${k}-${j}`) > 0.85 ? 0.6 : 1)}`}
            strokeWidth={(j % 17 === 2 ? 11 : 4) * u} strokeDasharray={`${(9 + random(`${id}d${j}`) * 14) * u} ${3 * u}`} />
        )))}
      </g>
    </g>
  );
};

// siluet London tercetak tipis (identitas SHERLOCOMP)
const Kota: React.FC<{w: number; h: number; u: number}> = ({w, h, u}) => (
  <g fill="#5a431f" opacity={0.17}>
    {Array.from({length: 18}, (_, i) => {
      const x = (i * w) / 17 - 40 * u, t = (70 + random(`kt${i}`) * 130) * u;
      return <path key={i} d={`M${x} ${h}V${h - t}L${x + 40 * u} ${h - t - 36 * u}L${x + 80 * u} ${h - t}V${h}Z`} />;
    })}
    <path d={`M${w * 0.16} ${h}V${h - 300 * u}L${w * 0.16 + 38 * u} ${h - 400 * u}L${w * 0.16 + 76 * u} ${h - 300 * u}V${h}Z`} />
    <circle cx={w * 0.16 + 38 * u} cy={h - 265 * u} r={24 * u} fill="#e9d9b2" />
  </g>
);

// Papan di belakang: berubah susunan tiap adegan, bergeser pelan (paralaks)
export const PapanLatar: React.FC<{benih: string; i: number; mulai: number}> = ({benih, i, mulai}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  const g = mulai + f;
  const balik = i % 2 === 1;
  const X = (x: number) => (balik ? w - x : x);
  const yPita = h * (0.34 + random(benih + 'p') * 0.24);
  const geser = Math.sin(g / 95) * 9 * u;
  const benang: [number, number][] = [[X(70 * u), h * 0.2], [X(w - 58 * u), h * 0.62]];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 95% 75% at 30% 22%, #e8d3a8 0%, #d3b782 55%, #b89760 100%)'}}>
      <AbsoluteFill style={{backgroundImage: BUTIR, opacity: 0.32}} />
      <AbsoluteFill style={{translate: `${geser}px ${geser * 0.4}px`, scale: '1.03'}}>
        <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
          <Peta id={`pa${i}`} u={u} pts={[[X(-60 * u), -60 * u], [X(360 * u), -60 * u], [X(230 * u), 90 * u], [X(70 * u), 150 * u], [X(-60 * u), 330 * u]]} />
          <Koran id={`ko${i}`} u={u} pts={[[X(w - 340 * u), -60 * u], [X(w + 60 * u), -60 * u], [X(w + 60 * u), 290 * u], [X(w - 70 * u), 190 * u], [X(w - 190 * u), 70 * u]]} />
          <Peta id={`pb${i}`} u={u} pts={[[X(-60 * u), h - 260 * u], [X(150 * u), h - 180 * u], [X(420 * u), h + 60 * u], [X(-60 * u), h + 60 * u]]} />
          <Koran id={`kb${i}`} u={u} pts={[[X(w + 60 * u), h - 330 * u], [X(w - 90 * u), h - 250 * u], [X(w - 320 * u), h + 60 * u], [X(w + 60 * u), h + 60 * u]]} />
          <Kota w={w} h={h} u={u} />
          {/* pita penanda */}
          <g transform={`rotate(${balik ? 2.2 : -2.2} ${w / 2} ${yPita})`}>
            <path d={robek(`pt${i}`, [[-60 * u, yPita], [w + 60 * u, yPita], [w + 60 * u, yPita + 170 * u], [-60 * u, yPita + 170 * u]], 16 * u)} fill={pita()} opacity={0.88} />
          </g>
          {/* benang merah antar paku di tepi: hanya di belakang lembar */}
          {benang.map(([x, y], k) => {
            const q = interpolate(f, [8 + k * 6, 24 + k * 6], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
            const tx = w / 2, ty = k ? h * 0.5 : h * 0.34;
            return <path key={k} d={`M${x} ${y}L${x + (tx - x) * q} ${y + (ty - y) * q}`} stroke={MERAH} strokeWidth={5 * u} />;
          })}
        </svg>
        {benang.map(([x, y], k) => <Paku key={k} d={40 * u} style={{left: x - 20 * u, top: y - 20 * u}} />)}
      </AbsoluteFill>
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${200 * u}px rgba(60,38,8,.34)`}} />
    </AbsoluteFill>
  );
};

// Perpindahan halaman: bergantian tepi sobek menyapu dan lembar berkas dibalik (3D)
export const HalamanPapan: React.FC<{i: number; a?: any; sebelum?: any; lanjut?: any; mulai: number; dur: number; children: React.ReactNode}> = ({i, a = {}, sebelum, lanjut, mulai, dur, children}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const masuk = i === 0 ? 1 : interpolate(f, [0, 15], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const benih = `hp${i}`;
  // kamera: ayunan singkat saat lembar datang, lalu gerak termotivasi sesuai jenis adegan (kamera.ts)
  const datang = interpolate(f, [0, 26], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const arah = i % 2 ? -1 : 1;
  const gerak = gerakKamera(a, i, f, dur, Math.min(w, h) / 1080);
  const kamera = `perspective(2200px) rotateX(${3.2 * datang}deg) rotateY(${arah * 2.6 * datang}deg) ${gerak === 'none' ? '' : gerak}`;
  // adegan ini akan "diselami": lembarnya terdorong ke titik fokus selama adegan berikutnya membuka
  const dorong = pakaiSelam(lanjut, a) ? interpolate(f, [dur, dur + 15], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 0;
  const [fx, fy] = titikFokus(a, w, h);
  const isi = (
    <AbsoluteFill style={{overflow: 'hidden', transformOrigin: `${fx}px ${fy}px`, scale: String(1 + 0.24 * dorong)}}>
      <PapanLatar benih={benih} i={i} mulai={mulai} />
      <AbsoluteFill style={{transform: kamera}}>{children}</AbsoluteFill>
      <Depan mulai={mulai} />
    </AbsoluteFill>
  );
  if (masuk >= 1) return isi;
  if (pakaiSelam(a, sebelum)) { // lensa terbuka dari bukti adegan sebelumnya
    const [x, y] = titikFokus(sebelum, w, h);
    const penuh = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 40;
    const R = penuh * masuk, tebal = 26 * (Math.min(w, h) / 1080);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{clipPath: `circle(${R}px at ${x}px ${y}px)`}}>{isi}</AbsoluteFill>
        <svg width={w} height={h} style={{position: 'absolute', filter: 'drop-shadow(0 14px 18px rgba(45,28,8,.5))'}}>
          <circle cx={x} cy={y} r={R + tebal / 2} fill="none" stroke="#c99a3b" strokeWidth={tebal} />
          <circle cx={x} cy={y} r={R} fill="none" stroke="#6d4a15" strokeWidth={tebal / 5} />
        </svg>
      </AbsoluteFill>
    );
  }
  if (i % 2) { // sapuan kertas sobek dari kanan
    const n = 16, x = (1 - masuk) * (w + 160) - 80;
    const tepi = Array.from({length: n + 1}, (_, k) => [x + (random(`${benih}e${k}`) - 0.5) * 90, (k / n) * h]);
    const garis = tepi.map(([a, b]) => `${a.toFixed(0)} ${b.toFixed(0)}`).join('L');
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{clipPath: `path('M${garis}L${w + 10} ${h}L${w + 10} 0Z')`}}>{isi}</AbsoluteFill>
        <svg width={w} height={h} style={{position: 'absolute', filter: 'drop-shadow(-14px 0 14px rgba(45,28,8,.45))'}}>
          <path d={`M${garis}`} fill="none" stroke="#fbf6e8" strokeWidth={26} strokeLinejoin="round" />
        </svg>
      </AbsoluteFill>
    );
  }
  return ( // halaman berkas diayun masuk dari kiri
    <AbsoluteFill style={{transformOrigin: '0% 50%', transform: `perspective(2600px) rotateY(${(1 - masuk) * 92}deg)`, boxShadow: '30px 0 60px rgba(45,28,8,.5)'}}>
      {isi}
      <AbsoluteFill style={{background: '#2b1a05', opacity: 0.3 * (1 - masuk)}} />
    </AbsoluteFill>
  );
};

// Baki bukti (9:16 tanpa tokoh): bukti yang sudah ditemukan dan yang masih misteri, agar penonton menunggu
export const adaBaki = (a: any, W: number, H: number) => {
  const total = (p as any).adegan.filter((x: any) => x.petunjuk).length;
  return papanAktif(p) && H / W > 1.5 && !!a.petunjuk && !a.karakter && !(p as any).caption?.aktif && total >= 2 && total <= 4;
};

export const Baki: React.FC<{kini: number}> = ({kini}) => {
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const u = Math.min(W, H) / 1080;
  const semua: any[] = (p as any).adegan.filter((x: any) => x.petunjuk);
  return (
    <div style={{position: 'absolute', left: 60 * u, right: 60 * u, top: H - 505 * u, height: 170 * u, display: 'flex', justifyContent: 'center', gap: 26 * u}}>
      {semua.map((x, k) => {
        const no = k + 1, dapat = no <= kini, baru = no === kini;
        const s = spring({frame: f - (baru ? 18 : 3 + k * 3), fps, config: {damping: 12, mass: 0.6}});
        const nama = String(x.label ?? x.teks ?? '');
        return (
          <div key={k} style={{position: 'relative', flex: 1, maxWidth: 290 * u, background: dapat ? KREM : '#cdb284', border: dapat ? 'none' : `${4 * u}px dashed rgba(28,23,18,.45)`, boxSizing: 'border-box',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: `${8 * u}px ${12 * u}px`, rotate: `${(k % 2 ? 1 : -1) * 2}deg`,
            boxShadow: dapat ? `${6 * u}px ${8 * u}px 0 ${baru ? MERAH : 'rgba(45,28,8,.35)'}, ${8 * u}px ${18 * u}px ${18 * u}px rgba(45,28,8,.3)` : 'none',
            translate: `0px ${(1 - s) * 60 * u}px`, scale: String(baru ? 0.9 + 0.14 * s : 1), opacity: Math.min(1, s * 2)}}>
            <div style={{fontFamily: CAP, fontSize: 62 * u, lineHeight: 1, color: dapat ? MERAH : 'rgba(28,23,18,.55)'}}>{dapat ? String.fromCharCode(64 + no) : '?'}</div>
            <div dir="auto" style={{fontFamily: '"Bebas Neue", Cairo, sans-serif', fontSize: 40 * u, lineHeight: 1.05, textAlign: 'center', color: TINTA, maxHeight: 84 * u, overflow: 'hidden'}}>{dapat ? (nama.length <= 24 ? nama : `BUKTI ${String.fromCharCode(64 + no)}`) : 'MISTERI'}</div>
            {dapat ? <Paku d={28 * u} style={{left: '50%', marginLeft: -14 * u, top: -12 * u}} /> : null}
          </div>
        );
      })}
    </div>
  );
};

// Kaca pembesar menyapu sekali: isi di bawah lensa benar-benar diperbesar
export const Lensa: React.FC<{y: number; mulai: number; lama: number; children: React.ReactNode}> = ({y, mulai, lama, children}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const u = Math.min(W, H) / 1080;
  const q = interpolate(f, [mulai, mulai + lama], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const tampil = f > mulai && f < mulai + lama;
  const R = 150 * u, x = -R * 1.4 + q * (W + R * 2.8), cy = y + Math.sin(q * Math.PI) * -50 * u;
  return (
    <AbsoluteFill>
      {children}
      {tampil ? (
        <>
          <AbsoluteFill style={{clipPath: `circle(${R}px at ${x}px ${cy}px)`}}>
            <AbsoluteFill style={{background: '#d9bf8b'}} />
            <AbsoluteFill style={{transformOrigin: `${x}px ${cy}px`, scale: '1.28'}}>{children}</AbsoluteFill>
          </AbsoluteFill>
          <svg width={W} height={H} style={{position: 'absolute', filter: `drop-shadow(${10 * u}px ${24 * u}px ${16 * u}px rgba(45,28,8,.45))`}}>
            <path d={`M${x + R * 0.72} ${cy + R * 0.72}l${R * 0.85} ${R * 0.85}`} stroke="#4a2c16" strokeWidth={46 * u} strokeLinecap="round" />
            <path d={`M${x + R * 0.7} ${cy + R * 0.7}l${R * 0.2} ${R * 0.2}`} stroke="#c99a3b" strokeWidth={56 * u} />
            <circle cx={x} cy={cy} r={R} fill="rgba(255,255,255,.06)" stroke="#c99a3b" strokeWidth={22 * u} />
            <circle cx={x} cy={cy} r={R - 9 * u} fill="none" stroke="#6d4a15" strokeWidth={4 * u} />
            <path d={`M${x - R * 0.7} ${cy - R * 0.2}A${R * 0.74} ${R * 0.74} 0 0 1 ${x - R * 0.15} ${cy - R * 0.72}`} fill="none" stroke="#fff" strokeWidth={12 * u} strokeLinecap="round" opacity={0.8} />
          </svg>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// Lapisan paling depan (di luar fokus) dan cahaya lampu meja: memberi kedalaman
export const Depan: React.FC<{mulai: number}> = ({mulai}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const u = Math.min(W, H) / 1080;
  const g = mulai + f;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle ${W * 0.8}px at ${W * (0.3 + 0.12 * Math.sin(g / 120))}px ${H * 0.2}px, rgba(255,246,214,.16), transparent 70%)`}} />
      {H / W > 1.5 ? (<>
      <div style={{position: 'absolute', left: -130 * u + Math.sin(g / 70) * 16 * u, bottom: -110 * u, width: 340 * u, height: 260 * u, background: 'radial-gradient(closest-side, rgba(242,230,200,.95) 45%, rgba(242,230,200,0))', rotate: '24deg'}} />
      <div style={{position: 'absolute', right: -60 * u - Math.sin(g / 80) * 14 * u, bottom: 90 * u, width: 160 * u, height: 160 * u, background: 'radial-gradient(circle closest-side, rgba(255,232,160,.95), rgba(190,142,44,.9) 45%, rgba(93,63,16,.5) 68%, rgba(93,63,16,0))'}} />
      </>) : null}
    </AbsoluteFill>
  );
};
