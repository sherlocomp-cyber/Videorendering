// Gaya "papan" (bawaan): meja bukti detektif SHERLOCOMP, kolase kertas berlapis dengan kedalaman 3D.
// Latar ruang detektif, tanpa bingkai kertas; potongan stiker dan cap bukti.
// Semua digambar kode (asli). Gerak halus agar nyaman ditonton; huruf selalu di atas kertas terang.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import type {Tema} from './tema';
import {BUTIR} from './tekstur';
import {Ruang, useRuang} from './tata';
import {kamera as gerakKamera} from './kamera';
import {pakaiSelam, titikFokus} from './selam';
import {latarUntuk, transisiUntuk} from './pilihVisual';
import {Ruang3D, ruangAktif} from './ruang';
import {DiKertas} from './tempel';
import {slotAdegan} from './meja';
import {Lingkungan} from './lingkungan';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TINTA = '#1c1712', MERAH = '#a81f17', KREM = '#f7f0df';
const CAP = '"Bebas Neue", Cairo, sans-serif';

export const papanAktif = (x: any) => x.sinema !== false && x.gaya !== 'pena';

export const TEMA_PAPAN: Tema = {
  latar: KREM, latar2: '#efe4c8', teks: TINTA, aksen: MERAH,
  judul: 'Fraunces, "Noto Naskh Arabic", Cairo, serif', isi: '"Libre Franklin", "Noto Naskh Arabic", Cairo, sans-serif', motif: '',
};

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
  const muncul = spring({frame: f - 11, fps, config: {damping: 11, mass: 0.4}});
  const diKertas = React.useContext(DiKertas); // lembarnya sudah ada di ruang 3D
  const sisa = diKertas ? 0 : 1 - Math.min(1, jatuh);
  const miring = (random(benih) - 0.5) * 1.1;
  return (
    <div data-lembar="" style={{width: r.w, perspective: 1600, padding: '34px 0 30px', boxSizing: 'border-box'}}>
      {(p as any).atmosfer !== false ? <style>{'[data-lembar] svg{filter:drop-shadow(3px 5px 2px rgba(42,24,4,.26))}'}</style> : null}
      <div style={{position: 'relative', width: r.w - 24, margin: '0 auto', transformOrigin: '50% 0%', opacity: diKertas ? 1 : Math.min(1, jatuh * 3),
        transform: `translateY(${-50 * sisa}px) rotateX(${24 * sisa}deg) rotate(${diKertas ? 0 : miring + sisa * 3}deg) scale(${1 + 0.08 * sisa})`,
      }}>
        <div style={{position: 'relative', padding: `${tepiY}px ${tepiX}px`, paddingBottom: tepiY + (diKertas && (label || cap) ? 60 : 0), boxSizing: 'border-box'}}>
          {/* lembar kertas berkas bertepi tegas: huruf terbaca tanpa sorotan putih */}
          {diKertas ? null : (<>
          <div style={{position: 'absolute', inset: 0, background: (p as any).atmosfer !== false ? `linear-gradient(135deg, rgba(255,255,255,.5), rgba(255,255,255,0) 45%, rgba(120,80,30,.18)), ${BUTIR}, ${KREM}` : KREM, borderRadius: 6, border: '2px solid #d8ba82', boxShadow: '0 18px 36px rgba(42,24,4,.45)'}} />
          <Paku style={{position: 'absolute', left: '50%', top: -20, marginLeft: -23}} />
          </>)}
          <Ruang.Provider value={{w: r.w - 24 - tepiX * 2, h: r.h - tepiY * 2 - 64}}>
            <div style={{position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{children}</div>
          </Ruang.Provider>
        </div>
        {label ? <div style={{position: 'absolute', left: 30, bottom: -26, fontFamily: CAP, fontSize: 40, letterSpacing: 3, color: KREM, background: TINTA, padding: '8px 24px 3px', rotate: '-2.5deg', boxShadow: '4px 8px 12px rgba(45,28,8,.35)', opacity: muncul}}>{label}</div> : null}
        {cap ? <Cap teks={cap} warna={capWarna} mulai={capMulai} ukuran={58} style={label ? {right: 14, bottom: -30} : {left: 14, bottom: -30}} /> : null}
      </div>
    </div>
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

// Latar: ruang kerja detektif SHERLOCOMP (jendela London berkabut, lampu, sidik jari, jejak, kaca pembesar)
const Sidik: React.FC<{x: number; y: number; u: number; r: number}> = ({x, y, u, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke="#5a3d18" strokeWidth={4 * u} opacity={0.2} strokeLinecap="round">
    {Array.from({length: 8}, (_, k) => <ellipse key={k} rx={(10 + k * 11) * u} ry={(15 + k * 14) * u} strokeDasharray={`${(40 + k * 17) * u} ${12 * u}`} />)}
  </g>
);

const LatarKantor: React.FC<{benih: string; i: number; mulai: number}> = ({benih, i, mulai}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
  const g = mulai + f;
  const balik = i % 2 === 1;
  const X = (x: number) => (balik ? w - x : x);
  const geser = Math.sin(g / 95) * 9 * u;
  const jw = Math.min(w * 0.62, 700 * u), jx = balik ? -jw * 0.16 : w - jw * 0.84, jy = h * 0.05, jh = h * 0.5;
  const jt = jx + jw / 2;
  const jendela = `M${jx} ${jy + jh}V${jy + jw * 0.3}Q${jt} ${jy - jw * 0.14} ${jx + jw} ${jy + jw * 0.3}V${jy + jh}Z`;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #b9925a 0%, #d8ba82 45%, #a77c45 74%, #5b3a1c 100%)'}}>
      <AbsoluteFill style={{backgroundImage: BUTIR, opacity: 0.2}} />
      <AbsoluteFill style={{translate: `${geser}px ${geser * 0.4}px`, scale: '1.03'}}>
        <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
          {/* pelapis dinding bergaris */}
          {Array.from({length: Math.ceil(w / (90 * u)) + 1}, (_, k) => <path key={k} d={`M${k * 90 * u} 0V${h * 0.74}`} stroke="#8a632f" strokeWidth={14 * u} opacity={0.12} />)}
          {/* jendela lengkung: langit senja dan siluet London */}
          <clipPath id={`jd${benih}`}><path d={jendela} /></clipPath>
          <path d={jendela} fill="#efdcae" />
          <g clipPath={`url(#jd${benih})`}>
            <circle cx={jt} cy={jy + jh * 0.24} r={70 * u} fill="#fff3cf" />
            <Kota w={w} h={jy + jh} u={u} />
            {[0.55, 0.7, 0.86].map((t, k) => <ellipse key={k} cx={jt + Math.sin(g / (80 + k * 25) + k * 2) * 120 * u} cy={jy + jh * t} rx={jw * 0.7} ry={46 * u} fill="#fbf0d2" opacity={0.45} />)}
          </g>
          <g fill="none" stroke="#5b3a1c" opacity={0.75}>
            <path d={jendela} strokeWidth={10 * u} />
            <path d={`M${jt} ${jy}V${jy + jh}M${jx} ${jy + jh * 0.56}H${jx + jw}`} strokeWidth={9 * u} opacity={0.45} />
          </g>
          {/* meja kayu */}
          <path d={`M0 ${h * 0.78}H${w}`} stroke="#c99a3b" strokeWidth={8 * u} opacity={0.7} />
          {[0.83, 0.89, 0.95].map((t) => <path key={t} d={`M0 ${h * t}Q${w / 2} ${h * t + 14 * u} ${w} ${h * t}`} fill="none" stroke="#2f1d0c" strokeWidth={3 * u} opacity={0.35} />)}
          {/* jejak penyelidikan */}
          <Sidik x={X(w - 120 * u)} y={h * 0.13} u={u} r={balik ? -24 : 24} />
          <Sidik x={X(90 * u)} y={h * 0.7} u={u} r={balik ? 30 : -30} />
          {Array.from({length: 5}, (_, k) => (
            <g key={k} transform={`translate(${X((70 + k * 85) * u)} ${h - (230 - k * 30 + (k % 2) * 45) * u}) rotate(${balik ? -65 : 65})`} fill="#f3dfae" opacity={interpolate(f, [6 + k * 4, 12 + k * 4], [0, 0.4], clamp)}>
              <ellipse rx={15 * u} ry={28 * u} />
              <circle cy={42 * u} r={13 * u} />
            </g>
          ))}
          {/* kaca pembesar di meja */}
          <g transform={`translate(${X(w - 140 * u)} ${h - 150 * u}) rotate(${balik ? 40 : -40})`}>
            <path d={`M0 ${74 * u}V${190 * u}`} stroke="#2f1d0c" strokeWidth={34 * u} strokeLinecap="round" />
            <circle r={78 * u} fill="rgba(255,248,224,.18)" stroke="#c99a3b" strokeWidth={17 * u} />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${230 * u}px rgba(42,24,4,.55)`}} />
    </AbsoluteFill>
  );
};

export const PapanLatar: React.FC<{benih: string; i: number; mulai: number; a?: any}> = ({a, ...q}) => {
  if (ruangAktif(a)) return <Ruang3D adegan={(p as any).adegan} diam="wide" />;
  const nama = latarUntuk(a, p);
  return nama === 'kantor' ? <LatarKantor {...q} /> : <Lingkungan nama={nama} {...q} />;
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
  const slot = ruangAktif(a) ? slotAdegan((p as any).adegan, i, w, h) : null;
  const kamera = slot ? 'none' : `perspective(2200px) rotateX(${3.2 * datang}deg) rotateY(${arah * 2.6 * datang}deg) ${gerak === 'none' ? '' : gerak}`;
  // adegan ini akan "diselami": lembarnya terdorong ke titik fokus selama adegan berikutnya membuka
  const jenisMasuk = transisiUntuk((p as any).adegan, i);
  const dorong = !slot && pakaiSelam(lanjut, a) ? interpolate(f, [dur, dur + 15], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 0;
  const [fx, fy] = titikFokus(a, w, h);
  const isi = (
    <AbsoluteFill style={{overflow: 'hidden', transformOrigin: `${fx}px ${fy}px`, scale: String(1 + 0.24 * dorong)}}>
      {ruangAktif(a) ? null : <PapanLatar benih={benih} i={i} mulai={mulai} a={a} />}
      <AbsoluteFill style={{transform: kamera}}>{children}</AbsoluteFill>
      {ruangAktif(a) ? null : <Depan mulai={mulai} />}
    </AbsoluteFill>
  );
  // di ruang foto, perpindahan adalah gerak kamera (RuangFoto), bukan sapuan halaman
  // ruang 3D: satu kanvas di Video.tsx; halaman hanya membawa isi, yang lama memudar saat kamera berangkat
  if (ruangAktif(a)) return <AbsoluteFill style={{opacity: lanjut ? interpolate(f, [dur - 5, dur], [1, 0], clamp) : 1}}>{isi}</AbsoluteFill>;
  if (masuk >= 1) return isi;
  if (jenisMasuk === 'selam' && sebelum) { // lensa terbuka dari bukti adegan sebelumnya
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
  const pudar = Math.min(1, masuk * 1.6);
  // dorong/tarik tidak pernah mengecilkan halaman: tepi yang terlihat akan tampak seperti bingkai
  if (jenisMasuk === 'dorong') return <AbsoluteFill style={{opacity: pudar, scale: String(1.22 - 0.22 * masuk), filter: `blur(${(1 - masuk) * 8}px)`}}>{isi}</AbsoluteFill>;
  if (jenisMasuk === 'tarik') return <AbsoluteFill style={{translate: `0px ${(masuk - 1) * h}px`, boxShadow: '0 30px 50px rgba(45,28,8,.45)'}}>{isi}</AbsoluteFill>;
  if (jenisMasuk === 'geser') return <AbsoluteFill style={{translate: `${(1 - masuk) * w}px 0px`, boxShadow: '-30px 0 50px rgba(45,28,8,.45)'}}>{isi}</AbsoluteFill>;
  if (jenisMasuk === 'fokus') return <AbsoluteFill style={{opacity: masuk, filter: `blur(${(1 - masuk) * 22}px)`}}>{isi}</AbsoluteFill>;
  if (jenisMasuk === 'cahaya') { // sapuan cahaya lembut, bukan kilatan
    const x = masuk * 160 - 30;
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{maskImage: `linear-gradient(105deg, #000 ${x - 14}%, transparent ${x + 6}%)`}}>{isi}</AbsoluteFill>
        <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${x - 14}%, rgba(255,226,160,.55) ${x - 3}%, transparent ${x + 8}%)`, opacity: 1 - masuk * masuk}} />
      </AbsoluteFill>
    );
  }
  if (jenisMasuk === 'sapu') { // sapuan kertas sobek dari kanan
    const n = 16, x = (1 - masuk) * (w + 160) - 80;
    const tepi = Array.from({length: n + 1}, (_, k) => [x + (random(`${benih}e${k}`) - 0.5) * 90, (k / n) * h]);
    const garis = tepi.map(([a, b]) => `${a.toFixed(0)} ${b.toFixed(0)}`).join('L');
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{clipPath: `path('M${garis}L${w + 10} ${h}L${w + 10} 0Z')`}}>{isi}</AbsoluteFill>
        <svg width={w} height={h} style={{position: 'absolute', filter: 'drop-shadow(-14px 0 14px rgba(45,28,8,.45))'}}>
          <path d={`M${garis}`} fill="none" stroke="#c99a3b" strokeWidth={16} strokeLinejoin="round" />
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
  // di ruang 3D, lembar yang sudah diperiksa di meja/papan adalah bakinya: tanpa kartu melayang
  return papanAktif(p) && !ruangAktif(a) && H / W > 1.5 && !!a.petunjuk && !a.karakter && !(p as any).caption?.aktif && total >= 2 && total <= 4;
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
  const diKertas = React.useContext(DiKertas);
  const q = interpolate(f, [mulai, mulai + lama], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const tampil = f > mulai && f < mulai + lama;
  const R = 150 * u, x = -R * 1.4 + q * (W + R * 2.8), cy = y + Math.sin(q * Math.PI) * -50 * u;
  return (
    <AbsoluteFill>
      {children}
      {tampil ? (
        <>
          <AbsoluteFill style={{clipPath: `circle(${R}px at ${x}px ${cy}px)`}}>
            <AbsoluteFill style={{background: diKertas ? '#f8f2e2' : '#d9bf8b'}} />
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
