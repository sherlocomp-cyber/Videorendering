// Satu-satunya isi bagian atas layar: label PETUNJUK, judul kecil (kaligrafi), atau watermark. Tidak pernah menumpuk.
import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import type {Tema} from './tema';
import {Pas, tata} from './tata';
import {Paku, papanAktif} from './papan';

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
  if (papanAktif(p)) { // label kertas berpaku, terbaca di atas pita maupun sobekan koran
    const jatuh = interpolate(lokal, [4, 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
    const slip = (anak: React.ReactNode, miring: number, gelap?: boolean) => (
      <div style={{position: 'relative', background: gelap ? '#1c1712' : '#f7f0df', color: gelap ? '#f7f0df' : '#1c1712', padding: '14px 30px 10px', rotate: `${miring}deg`, whiteSpace: 'nowrap',
        boxShadow: '5px 9px 0 rgba(168,31,23,.9), 8px 16px 18px rgba(45,28,8,.35)', opacity: jatuh, translate: `0px ${(1 - jatuh) * -30}px`}}>{anak}<Paku d={28} style={{left: -10, top: -12}} /></div>
    );
    const isiLabel = total && a.petunjuk ? slip(
      <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: t.isi, fontWeight: 800, fontSize: 40}}>PETUNJUK {a.petunjuk}/{total}
        {Array.from({length: total}, (_, i) => <span key={i} style={{width: 24, height: 24, borderRadius: 99, border: '3px solid #f7f0df', background: i < a.petunjuk ? '#f0b429' : 'transparent'}} />)}
      </div>, -1.2, true) : null;
    const isiTulisan = a.kaligrafi ? slip(<div style={{fontFamily: t.judul, fontStyle: 'italic', fontWeight: 700, fontSize: 52, lineHeight: 1.2, color: t.aksen}}>{a.kaligrafi}</div>, 1) : null;
    const merek = !isiLabel && !isiTulisan && (p as any).watermark ? slip(<div style={{fontFamily: '"Bebas Neue", Cairo, sans-serif', fontSize: 40, letterSpacing: 8}}>{(p as any).watermark}</div>, -1) : null;
    return (
      <Pas kotak={kotak} zoom={u} lebar={datar ? kotak.w / u : undefined}>
        <div style={{display: 'flex', flexDirection: datar ? 'row' : 'column', alignItems: 'center', justifyContent: datar && isiLabel && isiTulisan ? 'space-between' : 'center', width: datar ? '100%' : undefined, gap: datar ? 30 : 20, padding: '12px 14px'}}>
          {datar ? <>{isiTulisan}{isiLabel}{merek}</> : <>{isiLabel}{isiTulisan}{merek}</>}
        </div>
      </Pas>
    );
  }
  return (
    <Pas kotak={kotak} zoom={u} lebar={datar ? kotak.w / u : undefined}>
      <div style={{display: 'flex', flexDirection: datar ? 'row' : 'column', alignItems: 'center', justifyContent: datar && label && tulisan ? 'space-between' : 'center', width: datar ? '100%' : undefined, gap: datar ? 30 : 16}}>
        {datar ? <>{tulisan}{label}{tanda}</> : <>{label}{tulisan}{tanda}</>}
      </div>
    </Pas>
  );
};
