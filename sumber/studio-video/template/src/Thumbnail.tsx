// Sampul: judul dan gambar punya wilayah terpisah di tiap rasio, jadi huruf tidak pernah tertutup.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import p from './proyek.json';
import {TEMA} from './tema';
import {Potret} from './karakter';
import {Ilustrasi} from './ilustrasi';
import {Latar} from './latar';
import {Benda} from './aset';
import {Kertas, TEMA_SINEMA, sinemaAktif} from './tinta';
import {Pas} from './tata';
import {Cap, PapanLatar, Paku, TEMA_PAPAN, papanAktif, stiker} from './papan';

export const Thumbnail = () => {
  const sinema = sinemaAktif(p);
  const papan = papanAktif(p);
  const t = {...(papan ? TEMA_PAPAN : sinema ? TEMA_SINEMA : (TEMA[p.tema] ?? TEMA.kasus)), ...((p as any).warna ?? {})};
  const h: any = p.thumbnail;
  const {width: W, height: H} = useVideoConfig();
  const datar = W > H;
  const tinggi = H / W > 1.5;  // 9:16: judul tetap di area yang terlihat pada grid profil
  const visual = !!(h.gambar || h.karakter || h.ilustrasi || h.benda);
  const teks = datar ? {x: W * 0.05, y: H * 0.07, w: W * (visual ? 0.53 : 0.9), h: H * 0.86}
    : {x: W * 0.06, y: H * (tinggi ? 0.135 : 0.06), w: W * 0.88, h: H * (visual ? (tinggi ? 0.385 : 0.52) : (tinggi ? 0.6 : 0.88))};
  const bawah = datar ? {x: W * 0.6, y: H * 0.05, w: W * 0.4, h: H * 0.95}
    : {x: W * 0.4, y: H * (tinggi ? 0.54 : 0.6), w: W * 0.6, h: H * (tinggi ? 0.46 : 0.4)};
  // ikon/benda pendamping: di samping tokoh, tidak di belakang huruf
  const samping = datar ? null : {x: W * 0.06, y: bawah.y + bawah.h * 0.1, w: W * 0.32, h: bawah.h * 0.65};
  const kata = String(h.judul).split(' ');
  const panjang = Math.max(...kata.map((k: string) => k.length));
  const ukuran = Math.min(teks.w / (panjang * 0.7), Math.min(W, H) * 0.17);
  const sorot = String(h.sorot ?? '').toLowerCase().split(' ');
  const hias = h.gambar || h.karakter === 'sherlocomp-pensil' ? null : h.benda ? <Benda nama={h.benda} ukuran={Math.min(W, H) * 0.3} diam />
    : h.ilustrasi ? <Ilustrasi nama={h.ilustrasi} ukuran={Math.min(W, H) * 0.32} warna={t.aksen} tunda={-40} /> : null;
  if (papan) { // sampul kolase: judul besar di kertas sobek, tokoh/benda sebagai stiker berbayang
    const u = Math.min(W, H) / 1080;
    const uk = Math.min(teks.w * 0.86 / (panjang * 0.46), Math.min(W, H) * 0.215);
    const stik: React.CSSProperties = {position: 'absolute', inset: 0, filter: stiker(u * 1.35)};
    return (
      <AbsoluteFill style={{fontFamily: t.isi, color: t.teks}}>
        <PapanLatar benih={p.judul} i={0} mulai={60} />
        {h.gambar ? (
          <div style={{position: 'absolute', filter: stiker(u * 1.35), left: datar ? W * 0.6 : W * 0.04, top: datar ? H * 0.04 : H * (tinggi ? 0.54 : 0.6), width: datar ? W * 0.37 : W * 0.92, height: datar ? H * 0.92 : H * (tinggi ? 0.44 : 0.37)}}>
            <Img src={staticFile(h.gambar)} style={{width: '100%', height: '100%', objectFit: h.pas === 'penuh' ? 'cover' : 'contain', objectPosition: 'bottom'}} />
          </div>
        ) : null}
        {h.karakter ? <div style={stik}><Pas kotak={bawah} bawah hanyaLebar><Potret tokoh={h.karakter} pose={h.pose ?? 'kaget'} tinggi={bawah.h * (datar ? 1.35 : 1.45)} bicara={false} diam /></Pas></div> : null}
        {hias && !(datar && (h.karakter || h.gambar)) ? <div style={stik}><Pas kotak={samping && (h.karakter || h.gambar) ? samping : bawah}>{hias}</Pas></div> : null}
        <Pas kotak={teks} lebar={teks.w}>
          <div style={{position: 'relative', width: '90%', background: '#f7f0df', padding: `${uk * 0.42}px ${uk * 0.22}px ${uk * 0.26}px`, rotate: '-1.6deg', boxShadow: `${14 * u}px ${14 * u}px 0 #a81f17, ${18 * u}px ${34 * u}px ${34 * u}px rgba(45,28,8,.45)`}}>
            <div dir="auto" style={{fontFamily: '"Bebas Neue", Cairo, sans-serif', fontSize: uk, lineHeight: 1.04, textAlign: 'center', textTransform: 'uppercase'}}>
              {kata.map((k: string, i: number) => {
                const s = sorot.includes(k.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''));
                return <span key={i} style={{display: 'inline-block', margin: '0 0.1em', color: s ? '#f7f0df' : t.teks, background: s ? t.aksen : 'transparent', padding: s ? '0.04em 0.14em 0' : 0}}>{k}</span>;
              })}
            </div>
            <Paku d={uk * 0.3} style={{left: '50%', marginLeft: -uk * 0.15, top: -uk * 0.13}} />
            {h.label ? <Cap teks={h.label} mulai={-20} ukuran={uk * 0.34} style={{left: -uk * 0.12, bottom: -uk * 0.3, color: '#1c1712', background: '#f0b429', borderColor: '#1c1712'}} /> : null}
          </div>
        </Pas>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 70% 35%, ${t.latar}, ${t.latar2})`, fontFamily: t.isi, color: t.teks}}>
      {sinema ? <Kertas benih={p.judul} /> : <Latar t={t} motif={(p as any).motif ?? t.motif ?? ''} benih={p.judul} />}
      {h.karakter ? <Pas kotak={bawah} bawah hanyaLebar><Potret tokoh={h.karakter} pose={h.pose ?? 'kaget'} tinggi={bawah.h * (datar ? 1.35 : 1.45)} bicara={false} diam /></Pas> : null}
      {hias && samping ? <Pas kotak={samping}>{hias}</Pas> : null}
      {hias && !samping && !h.karakter ? <Pas kotak={bawah}>{hias}</Pas> : null}
      {h.gambar ? (
        <div style={{position: 'absolute', left: datar ? W * 0.6 : 0, top: datar ? 0 : H * (tinggi ? 0.54 : 0.6), width: datar ? W * 0.4 : W, height: datar ? H : H * (tinggi ? 0.46 : 0.4)}}>
          <Img src={staticFile(h.gambar)} style={{width: '100%', height: '100%', objectFit: h.pas === 'penuh' ? 'cover' : 'contain', objectPosition: 'bottom'}} />
        </div>
      ) : null}
      <Pas kotak={teks} lebar={teks.w}>
        {h.label ? <div style={{alignSelf: datar && visual ? 'flex-start' : 'center', background: t.aksen, color: t.latar, fontWeight: 800, fontSize: ukuran * 0.34, padding: `${ukuran * 0.08}px ${ukuran * 0.22}px`, borderRadius: 10, marginBottom: ukuran * 0.22, rotate: '-2deg'}}>{h.label}</div> : null}
        <div dir="auto" style={{width: '100%', textAlign: datar && visual ? 'left' : 'center', fontFamily: t.judul, fontWeight: 800, fontSize: ukuran, lineHeight: 1.12, textTransform: 'uppercase'}}>
          {kata.map((k: string, i: number) => {
            const s = sorot.includes(k.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''));
            return <span key={i} style={{display: 'inline-block', marginInlineEnd: '0.25em', color: s ? '#fff' : t.teks, background: s ? (sinema ? t.aksen : '#c92a2a') : 'transparent', padding: s ? '0 0.12em' : 0}}>{k}</span>;
          })}
        </div>
      </Pas>
      {papanAktif(p) ? null : <AbsoluteFill style={{border: `${Math.min(W, H) * 0.014}px solid ${t.aksen}`}} />}
    </AbsoluteFill>
  );
};
