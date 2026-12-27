// Analisis dokumen: kaca pembesar mendatangi baris yang janggal, stabilo menyapu, catatan detektif muncul.
// Posisi baris dihitung dari tinggi tetap (tanpa mengukur DOM) sehingga deterministik.
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Tema} from './tema';
import {useRuang} from './tata';

type P = {a: any; t: Tema; dur: number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const KOP = 100, BARIS = 82, TEPI = 40, R = 96; // R = jari-jari lensa

export const Dokumen: React.FC<P> = ({a, t, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = useRuang();
  const w = Math.min(r.w, 860), h = KOP + a.baris.length * BARIS + 40;
  const temuan: {baris: number; catatan: string}[] = a.janggal;
  const jatah = (dur * 0.68) / temuan.length;
  const mulai = (i: number) => dur * 0.12 + i * jatah;
  const datang = spring({frame: f - 2, fps, config: {damping: 15, mass: 0.7}});
  // lensa: singgah di tiap baris temuan lalu menyapunya
  const kunci: number[] = [0], X: number[] = [w * 0.86], Y: number[] = [h * 0.9];
  temuan.forEach((x, i) => {
    const y = KOP + (x.baris - 0.5) * BARIS;
    kunci.push(mulai(i) + jatah * 0.35, mulai(i) + jatah * 0.95);
    X.push(TEPI + 90, Math.max(TEPI + 120, Math.min(w - R, TEPI + String(a.baris[x.baris - 1]).length * 23 - 60))); Y.push(y, y);
  });
  // selesai memeriksa: lensa menyingkir agar semua temuan terbaca
  kunci.push(dur * 0.9); X.push(w * 0.86); Y.push(h * 0.9);
  const gerak = {...clamp, easing: Easing.inOut(Easing.cubic)};
  const lx = interpolate(f, kunci, X, gerak), ly = interpolate(f, kunci, Y, gerak);
  const kini = temuan.reduce((n, _, i) => (f >= mulai(i) + jatah * 0.45 ? i : n), -1);
  const lembar = (
    <div style={{position: 'relative', width: w, height: h, background: 'linear-gradient(135deg, #fffdf6 0%, #f8f1de 55%, #ece0c0 100%)', textAlign: 'left'}}>
      {/* lipatan kertas: di belakang tulisan, tepat di batas baris */}
      <div style={{position: 'absolute', left: 0, right: 0, top: KOP + Math.ceil(a.baris.length / 2) * BARIS - 13, height: 26, background: 'linear-gradient(rgba(90,60,20,0), rgba(90,60,20,.09) 48%, rgba(255,255,255,.7) 52%, rgba(255,255,255,0))'}} />
      <div style={{position: 'absolute', left: TEPI, right: TEPI, top: 0, height: KOP - 14, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '5px double #1c1712', fontFamily: t.judul, fontSize: 46, fontWeight: 800, textAlign: 'center'}}><span dir="auto">{a.kop}</span></div>
      {a.baris.map((b: string, i: number) => {
        const j = temuan.findIndex((x) => x.baris === i + 1);
        const q = j < 0 ? 0 : interpolate(f, [mulai(j) + jatah * 0.35, mulai(j) + jatah * 0.8], [0, 1], clamp);
        return (
          <div key={i} style={{position: 'absolute', left: TEPI, right: TEPI, top: KOP + i * BARIS, height: BARIS, display: 'flex', alignItems: 'center', borderBottom: '2px solid rgba(28,23,18,.14)'}}>
            <div style={{position: 'absolute', left: -6, top: 12, bottom: 12, width: `calc(${q * 100}% + 12px)`, background: 'rgba(227,166,36,.42)', opacity: q ? 1 : 0, borderBottom: `5px solid ${t.aksen}`}} />
            <span dir="auto" style={{position: 'relative', width: '100%', fontSize: 40, fontWeight: 600, whiteSpace: 'nowrap'}}>{b}</span>
          </div>
        );
      })}
    </div>
  );
  return (
    <>
      <div style={{fontFamily: t.judul, fontSize: 72, fontWeight: 800, marginBottom: 24}}>{a.teks}</div>
      <div style={{position: 'relative', width: w, height: h, transform: `perspective(1600px) rotateX(${22 * (1 - datang)}deg)`, transformOrigin: '50% 0%'}}>
        <div style={{boxShadow: '12px 18px 26px rgba(45,28,8,.32), 4px 5px 0 rgba(45,28,8,.18)'}}>{lembar}</div>
        {/* isi di bawah lensa benar-benar diperbesar */}
        <div style={{position: 'absolute', inset: 0, clipPath: `circle(${R}px at ${lx}px ${ly}px)`}}>
          <div style={{transformOrigin: `${lx}px ${ly}px`, scale: '1.22'}}>{lembar}</div>
        </div>
        <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(10px 18px 12px rgba(45,28,8,.4))'}}>
          <path d={`M${lx + R * 0.72} ${ly + R * 0.72}l${R * 0.75} ${R * 0.75}`} stroke="#4a2c16" strokeWidth={34} strokeLinecap="round" />
          <circle cx={lx} cy={ly} r={R} fill="rgba(255,255,255,.05)" stroke="#c99a3b" strokeWidth={15} />
          <path d={`M${lx - R * 0.72} ${ly - R * 0.18}A${R * 0.74} ${R * 0.74} 0 0 1 ${lx - R * 0.18} ${ly - R * 0.72}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
        </svg>
      </div>
      <div style={{height: 116, width: '100%', marginTop: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {kini >= 0 ? (() => {
          const s = spring({frame: f - Math.round(mulai(kini) + jatah * 0.45), fps, config: {damping: 13, mass: 0.6}});
          return <div dir="auto" style={{fontSize: 42, fontWeight: 800, color: '#fbfaf5', background: t.aksen, padding: '18px 32px', rotate: '-1.2deg', scale: String(0.8 + 0.2 * s), opacity: Math.min(1, s * 2), boxShadow: '7px 9px 0 rgba(28,23,18,.25)'}}>{temuan.length > 1 ? `${kini + 1}. ` : ''}{temuan[kini].catatan}</div>;
        })() : null}
      </div>
      <div style={{fontSize: 40, fontWeight: 600, marginTop: 10, opacity: 0.75}}>Dokumen ilustrasi</div>
    </>
  );
};
