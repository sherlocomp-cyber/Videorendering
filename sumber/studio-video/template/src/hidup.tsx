// Adegan hidup: hook sinematik, ilustrasi bergerak yang menjelaskan, dan lapisan retensi.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import type {Tema} from './tema';
import {Bingkai, usePas} from './detektif';
import {Isi, tata} from './tata';
import {Lembar, Lensa, papanAktif} from './papan';
import {DiKertas} from './tempel';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const halus = {...clamp, easing: Easing.inOut(Easing.cubic)};
const MERAH = '#8e1b12', HIJAU = '#2f5d46', TINTA = '#1d1a16', KERTAS = '#fbfaf5';
type P = {a: any; t: Tema; dur: number};
const kartu = (u: number): React.CSSProperties => ({background: KERTAS, color: TINTA, border: `${3 * u}px solid ${TINTA}`, borderRadius: 10 * u, boxShadow: `${8 * u}px ${8 * u}px 0 rgba(26,23,20,.2)`});

// HOOK: kata menghantam satu per satu, garis merah tergores, sorot senter menyapu halaman (bayangan tipis, tidak pernah gelap).
const Pembuka: React.FC<P> = ({a, t}) => {
  const {f, u, muncul} = usePas();
  const {width, height} = useVideoConfig();
  const kotak = tata(width, height, !!a.karakter, a.posisi === 'kiri').isi;
  const kata = String(a.teks).split(' ');
  const buka = interpolate(f, [0, 16], [45, 150], halus);
  const x = 50 + 14 * Math.sin(f / 9) * interpolate(f, [0, 16], [1, 0], clamp);
  const sesudah = 4 + kata.length * 4;
  const hentak = kata.reduce((s, _, i) => s + interpolate(f - (4 + i * 4), [0, 2, 8], [0, 1, 0], clamp), 0);
  const papan = papanAktif(p);
  const alas = (isi: React.ReactNode) => (papan ? <Lembar benih="hook" label="KASUS BARU">{isi}</Lembar> : isi);
  const diKertas = React.useContext(DiKertas); // di atas kertas 3D teks tidak digetarkan
  const guncang = diKertas ? 0 : hentak;
  const sapu = (isi: React.ReactNode) => (papan && a.lensa !== false ? <Lensa y={kotak.y + kotak.h * 0.45} mulai={sesudah + 14} lama={46}>{isi}</Lensa> : isi);
  return sapu(
    <AbsoluteFill>
      <AbsoluteFill style={{translate: `${(random(`x${f}`) - 0.5) * (papan ? 6 : 16) * u * guncang}px ${(random(`y${f}`) - 0.5) * (papan ? 6 : 16) * u * guncang}px`}}>
        <Isi kotak={kotak} nama={a.id}>{alas(<Bingkai t={t}>
          <div dir="auto" style={{fontFamily: t.judul, fontWeight: 900, fontSize: (/[\u0600-\u06FF]/.test(String(a.teks)) ? 160 : 130) * u, lineHeight: /[\u0600-\u06FF]/.test(String(a.teks)) ? 1.6 : 1.1, letterSpacing: /[\u0600-\u06FF]/.test(String(a.teks)) ? 0 : '-0.015em', textAlign: 'center'}}>
            {kata.map((k, i) => {
              const s = muncul(4 + i * 4);
              const merah = a.sorot && k.toLowerCase().includes(String(a.sorot).toLowerCase());
              return <span key={i} style={{display: 'inline-block', marginInlineEnd: '.26em', opacity: Math.min(1, s * 2), scale: String(1.5 - 0.5 * Math.min(1, s)), color: merah ? MERAH : t.teks}}>{k}</span>;
            })}
          </div>
          <svg width={Math.min(700, 620)} height={46} viewBox="0 0 700 50"><path d="M10 30C180 5 420 48 690 14" fill="none" stroke={MERAH} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - interpolate(f, [sesudah, sesudah + 10], [0, 1], halus)} /></svg>
          {a.sub ? <div dir="auto" style={{fontSize: 52 * u, fontWeight: 800, textAlign: 'center', marginTop: 24 * u, opacity: muncul(sesudah + 6)}}>{a.sub}</div> : null}
        </Bingkai>)}</Isi>
      </AbsoluteFill>
      {!papan && buka < 149 ? <AbsoluteFill style={{background: `radial-gradient(circle ${(buka / 100) * height}px at ${(x / 100) * width}px ${height * 0.3}px, transparent 55%, rgba(70,60,48,.3) 100%)`}} /> : null}
    </AbsoluteFill>,
  ) as React.ReactElement;
};

// Timbangan: dua hal dibandingkan; piring yang lebih berat turun.
const Timbangan: React.FC<P> = ({a, t, dur}) => {
  const {f, width, muncul} = usePas();
  const u = Math.min(1, width / 900);
  const berat = a.berat === 'kiri' ? -1 : 1;
  const miring = interpolate(f, [dur * 0.4, dur * 0.65], [0, 13 * berat], {...clamp, easing: Easing.out(Easing.back(2))});
  const r = (miring * Math.PI) / 180;
  const piring = (sisi: -1 | 1, isi: string, warna: string, tunda: number) => {
    const x = 450 + sisi * 300 * Math.cos(r), y = 160 + sisi * 300 * Math.sin(r);
    const s = muncul(tunda);
    return (
      <g transform={`translate(${x} ${y})`} opacity={Math.min(1, s)}>
        <path d="M0 0L-105 190M0 0L105 190" stroke={TINTA} strokeWidth={4} fill="none" />
        <path d="M-135 190H135Q100 250 0 250Q-100 250 -135 190Z" fill={warna} stroke={TINTA} strokeWidth={5} />
        <foreignObject x={-145} y={265} width={290} height={220}><div dir="auto" style={{textAlign: 'center', fontSize: 46, lineHeight: 1.25, fontWeight: 800, color: TINTA}}>{isi}</div></foreignObject>
      </g>
    );
  };
  return (
    <Bingkai t={t} judul={a.teks}>
      <svg width={900 * u} height={(width >= 900 ? 660 : 680) * u} viewBox="0 0 900 660" style={{overflow: 'visible'}}>
        <path d="M450 160V600M340 615H560" stroke={TINTA} strokeWidth={16} strokeLinecap="round" />
        <path d="M150 160H750" stroke={TINTA} strokeWidth={12} strokeLinecap="round" transform={`rotate(${miring} 450 160)`} />
        <circle cx={450} cy={160} r={24} fill={MERAH} />
        {piring(-1, a.kiri, a.berat === 'kiri' ? MERAH : HIJAU, 8)}
        {piring(1, a.kanan, a.berat === 'kiri' ? HIJAU : MERAH, 18)}
      </svg>
    </Bingkai>
  );
};

// Grafik batang yang tumbuh. data: [{label, nilai}]  (angka hanya dari sumber)
const Grafik: React.FC<P> = ({a, t, dur}) => {
  const {f, u} = usePas();
  const data: {label: string; nilai: number}[] = a.data;
  const maks = Math.max(...data.map((d) => d.nilai));
  return (
    <Bingkai t={t} judul={a.teks}>
      {a.bentuk === 'donat' ? <Donat data={data} f={f} u={u} dur={dur} akhiran={a.akhiran} /> : <div style={{width: '100%'}}>
        {data.map((d, i) => {
          const q = interpolate(f, [10 + (i * dur * 0.5) / data.length, 10 + dur * 0.2 + (i * dur * 0.5) / data.length], [0, 1], halus);
          return (
            <div key={i} style={{marginBottom: 40 * u, opacity: q > 0 ? 1 : 0.2}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 46 * u, fontWeight: 800, gap: 20 * u}}><span dir="auto">{d.label}</span><span>{a.tanpaAngka ? '' : `${Math.round(d.nilai * q).toLocaleString('id-ID')}${a.akhiran ?? ''}`}</span></div>
              <div style={{height: 66 * u, marginTop: 12 * u, width: `${Math.max(2, (d.nilai / maks) * q * 100)}%`, ...kartu(u), background: d.nilai === maks ? MERAH : HIJAU}} />
            </div>
          );
        })}
      </div>}
    </Bingkai>
  );
};

const Donat: React.FC<{data: {label: string; nilai: number}[]; f: number; u: number; dur: number; akhiran?: string}> = ({data, f, u, dur, akhiran}) => {
  const total = data.reduce((s, d) => s + d.nilai, 0) || 1;
  const warna = [MERAH, HIJAU, '#c99a3b', '#7a5a33', TINTA];
  const q = interpolate(f, [8, Math.max(20, dur * 0.55)], [0, 1], halus);
  let lewat = 0;
  return (
    <div style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 * u}}>
      <svg width={440 * u} height={440 * u} viewBox="-110 -110 220 220">
        {data.map((d, i) => {
          const bagian = (d.nilai / total) * 100, awal = lewat; lewat += bagian;
          const tampak = Math.max(0, Math.min(bagian, q * 100 - awal));
          return <circle key={i} r={78} fill="none" stroke={warna[i % 5]} strokeWidth={46} pathLength={100} strokeDasharray={`${tampak} ${100 - tampak}`} strokeDashoffset={-awal} transform="rotate(-90)" />;
        })}
      </svg>
      <div>
        {data.map((d, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18 * u, fontSize: 44 * u, fontWeight: 800, marginTop: 12 * u}}>
            <span style={{width: 34 * u, height: 34 * u, borderRadius: 8 * u, background: warna[i % 5]}} />
            <span dir="auto">{d.label}</span><span>{Math.round((d.nilai / total) * 100)}%{akhiran ?? ''}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Lini/rute penyelidikan: kaca pembesar berpindah dari titik ke titik, titik aktif disorot.
const Lini: React.FC<P> = ({a, t, dur}) => {
  const {f, u, height, muncul} = usePas();
  const butir: string[] = a.butir.slice(0, 4);
  const n = butir.length, jarak = Math.max(165, Math.min(220, (height - 130) / n));
  const pos = interpolate(f, butir.map((_, i) => 8 + (i * dur * 0.75) / n + 6).flatMap((x) => [x - 6, x + 6]), butir.flatMap((_, i) => [Math.max(0, i - 1), i]), halus);
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{position: 'relative', width: '100%', height: n * jarak * u}}>
        <svg width={120 * u} height={n * jarak * u} style={{position: 'absolute', left: 0, overflow: 'visible'}}>
          <path d={`M${60 * u} ${70 * u}V${(70 + (n - 1) * jarak) * u}`} stroke={TINTA} strokeWidth={6 * u} strokeDasharray={`${18 * u} ${16 * u}`} />
          <path d={`M${60 * u} ${70 * u}V${(70 + pos * jarak + 0.01) * u}`} stroke={MERAH} strokeWidth={12 * u} />
        </svg>
        {butir.map((b, i) => {
          const aktif = Math.round(pos) === i;
          return <div key={i} dir="auto" style={{position: 'absolute', left: 140 * u, right: 0, top: i * jarak * u, minHeight: 140 * u, display: 'flex', alignItems: 'center', padding: `${16 * u}px ${28 * u}px`, fontSize: 48 * u, lineHeight: 1.3, fontWeight: 800,
            ...kartu(u), background: aktif ? MERAH : KERTAS, color: aktif ? KERTAS : TINTA, scale: String(aktif ? 1.04 : 1), opacity: Math.min(1, muncul(4 + i * 4)) * (i <= Math.round(pos) ? 1 : 0.4)}}>{b}</div>;
        })}
        <svg width={170 * u} height={170 * u} viewBox="0 0 170 170" style={{position: 'absolute', left: -15 * u, top: (pos * jarak - 5) * u, overflow: 'visible'}}>
          <circle cx={75} cy={75} r={52} fill="rgba(255,255,255,.35)" stroke={TINTA} strokeWidth={12} /><path d="M112 112L158 158" stroke={TINTA} strokeWidth={20} strokeLinecap="round" />
        </svg>
      </div>
    </Bingkai>
  );
};

// Tangga: kemajuan bertahap; penanda melompat naik.
const Tangga: React.FC<P> = ({a, t, dur}) => {
  const {f, width, muncul} = usePas();
  const u = Math.min(1, width / 900);
  const butir: string[] = a.butir.slice(0, 4);
  const n = butir.length, L = 900 / n;
  const waktu = (i: number) => 10 + (i * dur * 0.7) / n;
  let x = L / 2, y = 700 - 140 - 60;
  butir.forEach((_, i) => {
    if (!i) return;
    const q = interpolate(f, [waktu(i), waktu(i) + 10], [0, 1], halus);
    x += q * L; y -= q * 140 + Math.sin(q * Math.PI) * 90;
  });
  return (
    <Bingkai t={t} judul={a.teks}>
      <svg width={900 * u} height={720 * u} viewBox="0 0 900 720" style={{overflow: 'visible'}}>
        {butir.map((b, i) => {
          const h = (i + 1) * 140, s = Math.min(1, muncul(i * 4));
          return (
            <g key={i} opacity={s}>
              <rect x={i * L + 6} y={700 - h * s} width={L - 12} height={h * s} fill={i === n - 1 && f > waktu(i) ? HIJAU : KERTAS} stroke={TINTA} strokeWidth={5} />
              <foreignObject x={i * L + 10} y={700 - h + 12} width={L - 20} height={h - 16}><div dir="auto" style={{textAlign: 'center', fontSize: 40, lineHeight: 1.2, fontWeight: 800, color: i === n - 1 && f > waktu(i) ? KERTAS : TINTA}}>{b}</div></foreignObject>
            </g>
          );
        })}
        <g transform={`translate(${x} ${y})`}><circle r={46} fill={MERAH} stroke={TINTA} strokeWidth={6} /><circle cx={-6} cy={-6} r={18} fill="none" stroke={KERTAS} strokeWidth={6} /><path d="M7 7L22 22" stroke={KERTAS} strokeWidth={8} strokeLinecap="round" /></g>
      </svg>
    </Bingkai>
  );
};

export const HIDUP: Record<string, React.FC<P>> = {pembuka: Pembuka, timbangan: Timbangan, grafik: Grafik, lini: Lini, tangga: Tangga};

// Lapisan sinema + retensi di atas semua adegan: dorongan kamera berdenyut, cahaya lampu, bingkai lebar, pelacak petunjuk.
export const Denyut: React.FC<{a: any; children: React.ReactNode}> = ({a, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (a.denyut === false || a.jenis === 'gambar') return <AbsoluteFill>{children}</AbsoluteFill>;
  // tiap ~2,4 detik kamera "mengetuk" maju lalu kembali: perubahan visual yang menahan mata
  const jeda = Math.round(2.4 * fps), k = f % jeda;
  const d = f < jeda ? 0 : interpolate(k, [0, 4, 18], [0, 1, 0], clamp);
  return <AbsoluteFill style={{scale: String(1 + 0.012 * d)}}>{children}</AbsoluteFill>;
};

export const LapisanSinema: React.FC<{t: Tema}> = ({t}) => {
  const f = useCurrentFrame();
  const {width: w, height: h} = useVideoConfig();
  const u = Math.min(w, h) / 1080;
    const bar = (p as any).bingkai === true ? h * 0.022 : 0;  // bilah hitam hanya bila diminta
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 62% at ${50 + 4 * Math.sin(f / 70)}% 44%, rgba(255,255,255,.08) 0%, transparent 62%, rgba(90,80,65,.08) 100%)`}} />
      {Array.from({length: 26}, (_, i) => <div key={i} style={{position: 'absolute', width: (4 + random(`r${i}`) * 6) * u, height: (4 + random(`r${i}`) * 6) * u, borderRadius: 99, background: 'rgba(120,115,108,.28)',
        left: random(`x${i}`) * w + Math.sin(f / 30 + i) * 20 * u, top: (((random(`y${i}`) * h - f * (0.4 + random(`v${i}`)) * u) % h) + h) % h}} />)}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: bar, background: '#0b090c'}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: bar, background: '#0b090c'}} />
    </AbsoluteFill>
  );
};
