import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import p from './proyek.json';
import {TEMA} from './tema';
import {Potret} from './karakter';
import {Ilustrasi} from './ilustrasi';
import {Latar} from './latar';
import {Benda} from './aset';
import {Kertas, TEMA_SINEMA, sinemaAktif} from './tinta';

export const Thumbnail = () => {
  const sinema = sinemaAktif(p);
  const t = {...(sinema ? TEMA_SINEMA : (TEMA[p.tema] ?? TEMA.kasus)), ...((p as any).warna ?? {})};
  const h: any = p.thumbnail;
  const {width, height} = useVideoConfig();
  const lebar = width > height;
  const kata = String(h.judul).split(' ');
  const panjang = Math.max(...kata.map((k: string) => k.length));
  // huruf mengecil otomatis bila kata atau judul panjang
  const visual = h.gambar || h.karakter;
  const kolom = width * (lebar && visual ? 0.54 : 0.86);
  const ukuran = Math.min(kolom / (panjang * 0.68), Math.min(width, height) * (kata.length > 5 ? 0.12 : 0.16));
  const sorot = String(h.sorot ?? '').toLowerCase().split(' ');
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 70% 35%, ${t.latar}, ${t.latar2})`, fontFamily: t.isi, color: t.teks}}>
      {sinema ? <Kertas benih={p.judul} /> : <Latar t={t} motif={(p as any).motif ?? t.motif ?? ''} benih={p.judul} />}
      {h.karakter ? <div style={{position: 'absolute', right: width * 0.02, bottom: 0}}><Potret tokoh={h.karakter} pose={h.pose ?? 'kaget'} tinggi={height * (lebar ? 1.15 : height > width ? 0.56 : 0.7)} bicara={false} diam /></div> : null}
      {h.ilustrasi ? <div style={{position: 'absolute', left: width * (lebar ? 0.47 : 0.07), ...(lebar ? {top: height * 0.06} : {bottom: height * 0.17})}}><Ilustrasi nama={h.ilustrasi} ukuran={Math.min(width, height) * 0.24} warna={t.aksen} tunda={-40} /></div> : null}
      {h.benda ? <div style={{position: 'absolute', left: width * (lebar ? 0.47 : 0.07), ...(lebar ? {top: height * 0.06} : {bottom: height * 0.17})}}><Benda nama={h.benda} ukuran={Math.min(width, height) * 0.34} diam /></div> : null}
      {h.gambar ? (
        <div style={{position: 'absolute', right: 0, bottom: 0, width: lebar ? '42%' : '100%', height: lebar ? '100%' : '46%'}}>
          <Img src={staticFile(h.gambar)} style={{width: '100%', height: '100%', objectFit: h.pas === 'penuh' ? 'cover' : 'contain', objectPosition: 'bottom'}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: width * 0.06, width: kolom, top: lebar ? 0 : height * 0.13, height: lebar ? '100%' : height * 0.4,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: lebar && visual ? 'flex-start' : 'center', textAlign: lebar && visual ? 'left' : 'center', ...(lebar && !visual ? {left: width * 0.07} : {})}}>
        {h.label ? <div style={{background: t.aksen, color: t.latar, fontWeight: 800, fontSize: ukuran * 0.32, padding: `${ukuran * 0.08}px ${ukuran * 0.22}px`, borderRadius: 10, marginBottom: ukuran * 0.25, rotate: '-2deg'}}>{h.label}</div> : null}
        <div dir="auto" style={{fontFamily: t.judul, fontWeight: 800, fontSize: ukuran, lineHeight: 1.08, textTransform: 'uppercase'}}>
          {kata.map((k: string, i: number) => {
            const s = sorot.includes(k.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''));
            return <span key={i} style={{display: 'inline-block', marginInlineEnd: '0.25em', color: s ? '#fff' : t.teks, background: s ? '#c92a2a' : 'transparent', padding: s ? '0 0.12em' : 0}}>{k}</span>;
          })}
        </div>
      </div>
      <AbsoluteFill style={{border: `${Math.min(width, height) * 0.014}px solid ${t.aksen}`}} />
    </AbsoluteFill>
  );
};
