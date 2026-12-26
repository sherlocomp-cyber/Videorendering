// Satu-satunya isi bagian atas layar: label PETUNJUK, judul kecil (kaligrafi), atau watermark. Tidak pernah menumpuk.
import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import type {Tema} from './tema';
import {Pas, tata} from './tata';

export const Kepala: React.FC<{t: Tema}> = ({t}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const ad: any[] = (p as any).adegan;
  const a = ad.find((x) => f / fps >= x.mulai && f / fps < x.selesai);
  if (!a) return null;
  const total = ad.filter((x) => x.petunjuk).length;
  const kotak = tata(width, height, false, false).kepala;
  const lokal = f - Math.round(a.mulai * fps);
  const q = interpolate(lokal, [8, 28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const datar = width >= height;
  const label = total && a.petunjuk ? (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 26px', background: '#fbfaf5', color: '#1d1a16', border: '3px solid #1d1a16', borderRadius: 10, boxShadow: '7px 7px 0 rgba(26,23,20,.2)', fontFamily: t.isi, fontWeight: 800, fontSize: 40, whiteSpace: 'nowrap'}}>
      PETUNJUK {a.petunjuk}/{total}
      {Array.from({length: total}, (_, i) => <span key={i} style={{width: 24, height: 24, borderRadius: 99, border: '3px solid #1d1a16', background: i < a.petunjuk ? t.aksen : 'transparent'}} />)}
    </div>
  ) : null;
  const tulisan = a.kaligrafi ? (
    <div style={{clipPath: `inset(-30% ${(1 - q) * 100}% -30% -5%)`, fontFamily: t.judul, fontStyle: 'italic', fontWeight: 700, fontSize: 56, lineHeight: 1.2, color: t.aksen, borderBottom: '3px solid rgba(26,23,20,.6)', padding: '0 18px 4px', whiteSpace: 'nowrap'}}>{a.kaligrafi}</div>
  ) : null;
  const tanda = !label && !tulisan && (p as any).watermark ? <div style={{fontFamily: t.judul, fontSize: 32, letterSpacing: 6, color: t.teks, opacity: 0.6, whiteSpace: 'nowrap'}}>{(p as any).watermark}</div> : null;
  return (
    <Pas kotak={kotak} zoom={u} lebar={datar ? kotak.w / u : undefined}>
      <div style={{display: 'flex', flexDirection: datar ? 'row' : 'column', alignItems: 'center', justifyContent: datar && label && tulisan ? 'space-between' : 'center', width: datar ? '100%' : undefined, gap: datar ? 30 : 16}}>
        {datar ? <>{tulisan}{label}{tanda}</> : <>{label}{tulisan}{tanda}</>}
      </div>
    </Pas>
  );
};
