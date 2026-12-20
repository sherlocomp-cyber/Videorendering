import React from 'react';
import {AbsoluteFill, Easing, Freeze, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import captions from './captions.json';
import {jadwal} from './jadwal';
import {TEMA, Tema} from './tema';
import {CUSTOM} from './custom';
import {Karakter, Potret} from './karakter';
import {Ilustrasi} from './ilustrasi';
import {Latar} from './latar';
import {DETEKTIF} from './detektif';
import {Benda} from './aset';
import {OverlayAset} from './OverlayAset';
import {Panggung, pilihSemua} from './panggung';
import {FilmTua, FilterPena, Halaman, REMBES, TEMA_SINEMA, lamaBeku, sinemaAktif} from './tinta';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sinema = sinemaAktif(p);
const t: Tema = {...(sinema ? TEMA_SINEMA : (TEMA[p.tema] ?? TEMA.kasus)), ...((p as any).warna ?? {})};

// Ilustrasi panggung per adegan (dipilih sekali; kunci = objek adegan)
const PILIH = new Map<any, string | null>();
(() => { const h = pilihSemua((p as any).adegan, p); (p as any).adegan.forEach((a: any, i: number) => PILIH.set(a, h[i])); })();

const Masuk: React.FC<{tunda?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({tunda = 0, children, style}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - tunda, fps, config: {damping: 14, mass: 0.6}});
  const kabur = Math.max(0, 1 - s) * 14;
  return <div style={{opacity: Math.min(1, s), translate: `0px ${(1 - s) * (sinema ? 24 : 60)}px`, ...(sinema && kabur > 0.3 ? {filter: `blur(${kabur}px)`} : {}), ...style}}>{children}</div>;
};

// Ken Burns untuk gambar; video diputar tanpa suara (suara diatur render.py)
const Media: React.FC<{a: any; dur: number; penuh?: boolean}> = ({a, dur, penuh}) => {
  const f = useCurrentFrame();
  const isVideo = /\.(mp4|webm|mov)$/i.test(a.file);
  const gaya: React.CSSProperties = {width: '100%', height: '100%', objectFit: a.pas === 'utuh' ? 'contain' : 'cover',
    scale: String(interpolate(f, [0, dur], penuh ? [1.02, 1.12] : [1, 1.06], clamp))};
  return isVideo ? <OffthreadVideo muted src={staticFile(a.file)} style={gaya} /> : <Img src={staticFile(a.file)} style={gaya} />;
};

const Adegan: React.FC<{a: any; dur: number}> = ({a, dur}) => {
  const f = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const keluar = sinema ? 1 : interpolate(f, [dur - 6, dur], [1, 0], clamp);
  const judul: React.CSSProperties = {fontFamily: t.judul, fontSize: 104 * u, lineHeight: 1.15, fontWeight: 800};
  const sub: React.CSSProperties = {fontSize: 54 * u, lineHeight: 1.4, fontWeight: 500, marginTop: 28 * u};
  const garis = <div style={{height: 10 * u, background: t.aksen, width: interpolate(f, [8, 26], [0, 260 * u], {...clamp, easing: Easing.out(Easing.cubic)}), margin: `${30 * u}px auto 0`}} />;
  // ruang aman: bawah dan atas dikosongkan untuk tombol aplikasi dan caption
  const area: React.CSSProperties = {justifyContent: 'center', alignItems: 'center', textAlign: 'center', color: t.teks, fontFamily: t.isi,
    padding: `${height * 0.1}px ${width * 0.09}px ${height * 0.24}px`, opacity: keluar};
  const tegak = height > width;
  const cap = (p.caption as any)?.aktif;
  const kanan = a.posisi !== 'kiri';
  if (a.karakter) {
    if (tegak) area.padding = `${height * 0.1}px ${width * 0.09}px ${height * (cap ? 0.5 : 0.4)}px`;
    else area.padding = `${height * 0.08}px ${width * (kanan ? 0.3 : 0.06)}px ${height * 0.2}px ${width * (kanan ? 0.06 : 0.3)}px`;
  }
  // tampil: "dekat" (bawaan, setengah badan dari tepi bawah) atau "penuh" (kaki menapak tanah)
  const penuh = (a as any).tampil === 'penuh';
  const nominal = height * (tegak ? (a.ukuran ?? (penuh ? (a.karakter === 'duo' || (a.sub && (a.benda || a.ilustrasi)) ? 0.25 : 0.36) : (a.karakter === 'duo' ? 0.44 : 0.56))) : (penuh ? 0.72 : 1.0));
  const tokoh = a.karakter ? (
    <div style={{position: 'absolute', bottom: penuh ? height * (tegak ? (cap ? 0.26 : 0.045) : 0.05) : (cap ? height * 0.2 : 0), [kanan ? 'right' : 'left']: width * (penuh ? 0.05 : 0.02), opacity: keluar,
      ...(!penuh && cap ? {WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent)', maskImage: 'linear-gradient(to bottom, #000 78%, transparent)'} : {})}}>
      {penuh ? <Karakter tokoh={a.karakter} pose={a.pose} tinggi={nominal} cermin={!kanan} /> : <Potret tokoh={a.karakter} pose={a.pose} tinggi={nominal} cermin={!kanan} />}
    </div>
  ) : null;
  const vis = PILIH.get(a) ?? null;
  const gbr = vis ? <div style={{marginBottom: 36 * u}}><Panggung nama={vis} sisi={(a.karakter ? 300 : tegak ? 520 : 360) * u} dur={dur} a={a} /></div> : a.benda ? <div style={{marginBottom: 36 * u}}><Benda nama={a.benda} ukuran={(a.karakter ? 300 : 420) * u} tunda={4} /></div> : a.ilustrasi ? <div style={{marginBottom: 36 * u}}><Ilustrasi nama={a.ilustrasi} ukuran={(a.karakter ? 300 : 420) * u} warna={t.aksen} tunda={4} /></div> : null;

  if (a.jenis === 'langkah') {
    return (
      <AbsoluteFill>
        <AbsoluteFill style={area}>
          <Masuk style={{background: t.aksen, color: t.latar2, borderRadius: 99, padding: `${10 * u}px ${36 * u}px`, fontSize: 40 * u, fontWeight: 800}}>LANGKAH {a.nomor}{a.dari ? ` / ${a.dari}` : ''}</Masuk>
          <Masuk tunda={5} style={{...judul, fontSize: 74 * u, margin: `${28 * u}px 0`}}><span dir="auto">{a.teks}</span></Masuk>
          {a.file ? <Masuk tunda={10} style={{width: '100%', height: height * (a.karakter ? 0.2 : 0.34), overflow: 'hidden', borderRadius: 24 * u, border: `${5 * u}px solid ${t.aksen}`}}><Media a={{pas: 'utuh', ...a}} dur={dur} /></Masuk> : gbr}
          {a.sub ? <Masuk tunda={16} style={sub}><span dir="auto">{a.sub}</span></Masuk> : null}
        </AbsoluteFill>
        {tokoh}
      </AbsoluteFill>
    );
  }
  if (a.jenis === 'banding') {
    const kartu = (ok: boolean, isi: string, tunda: number) => (
      <Masuk tunda={tunda} style={{display: 'flex', alignItems: 'center', gap: 28 * u, width: '100%', marginTop: 28 * u, padding: 30 * u, borderRadius: 24 * u, background: ok ? '#1f7a4d' : '#b3261e', color: '#fff', textAlign: 'left', boxSizing: 'border-box'}}>
        <Ilustrasi nama={ok ? 'cek' : 'silang'} ukuran={110 * u} warna="#fff" tunda={tunda} />
        <span dir="auto" style={{fontSize: 52 * u, fontWeight: 800, lineHeight: 1.3, flex: 1}}>{isi}</span>
      </Masuk>
    );
    return (
      <AbsoluteFill>
        <AbsoluteFill style={area}>
          <Masuk style={{...judul, fontSize: 72 * u}}>{a.teks}</Masuk>
          {kartu(false, a.salah, 8)}
          {kartu(true, a.benar, Math.max(20, Math.floor(dur * 0.4)))}
        </AbsoluteFill>
        {tokoh}
      </AbsoluteFill>
    );
  }

  if (a.jenis === 'gambar') {
    return (
      <AbsoluteFill style={{opacity: keluar}}>
        <AbsoluteFill style={{overflow: 'hidden'}}><Media a={a} dur={dur} penuh /></AbsoluteFill>
        {a.teks ? (
          <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: height * 0.11}}>
            <Masuk style={{...judul, fontSize: 72 * u, background: t.latar, color: t.teks, padding: `${16 * u}px ${34 * u}px`, borderRadius: 18 * u, maxWidth: '86%', textAlign: 'center'}}>{a.teks}</Masuk>
          </AbsoluteFill>
        ) : null}
      </AbsoluteFill>
    );
  }
  const D = DETEKTIF[a.jenis];
  if (D) return <AbsoluteFill style={{opacity: keluar, scale: String(interpolate(f, [0, dur], [1, 1.045], clamp))}}><D a={a} t={t} dur={dur} />{tokoh}</AbsoluteFill>;
  if (a.jenis === 'custom') {
    const C = CUSTOM[a.nama];
    if (!C) throw new Error(`Adegan custom "${a.nama}" belum didaftarkan di custom.tsx`);
    return <C a={a} t={t} />;
  }
  if (a.jenis === 'daftar') {
    const jeda = Math.max(8, Math.floor((dur * 0.6) / a.butir.length));
    return (
      <AbsoluteFill>
      {tokoh}
      <AbsoluteFill style={area}>
        {vis && a.butir.length <= 4 ? <div style={{marginBottom: 24 * u}}><Panggung nama={vis} sisi={300 * u} dur={dur} a={a} /></div> : null}
        <Masuk style={{...judul, fontSize: 80 * u}}>{a.teks}</Masuk>
        {garis}
        <div style={{width: '100%', marginTop: 40 * u}}>
          {a.butir.map((b: string, i: number) => (
            <Masuk key={i} tunda={14 + i * jeda} style={{...sub, display: 'flex', gap: 24 * u, textAlign: 'left', padding: `${18 * u}px ${30 * u}px`, borderRadius: 20 * u, border: `${4 * u}px solid ${t.aksen}`, background: 'rgba(127,127,127,0.12)'}}>
              <b style={{color: t.aksen}}>{i + 1}</b><span dir="auto">{b}</span>
            </Masuk>
          ))}
        </div>
      </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  if (a.jenis === 'angka') {
    const n = Math.round(interpolate(f, [0, Math.min(dur * 0.7, 2 * fps)], [0, a.nilai], {...clamp, easing: Easing.out(Easing.cubic)}));
    return (
      <AbsoluteFill>
      {tokoh}
      <AbsoluteFill style={area}>
        {gbr}
        <Masuk style={{...judul, fontSize: 230 * u, color: t.aksen}}>{a.awalan ?? ''}{n.toLocaleString('id-ID')}{a.akhiran ?? ''}</Masuk>
        <Masuk tunda={10} style={sub}>{a.teks}</Masuk>
      </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  // judul | teks | kutipan | penutup
  const besar = a.jenis === 'judul' || a.jenis === 'penutup';
  return (
    <AbsoluteFill>
    {tokoh}
    <AbsoluteFill style={area}>
      {gbr}
      {a.file ? <Masuk style={{width: '80%', height: height * 0.28, marginBottom: 40 * u, overflow: 'hidden', borderRadius: 24 * u}}><Media a={a} dur={dur} /></Masuk> : null}
      {a.jenis === 'kutipan' ? <div style={{...judul, fontSize: 200 * u, color: t.aksen, height: 140 * u}}>“</div> : null}
      <div dir="auto" style={{...judul, fontSize: (besar ? 112 : 76) * u}}>
        {String(a.teks).split(' ').map((k, i) => (
          <Masuk key={i} tunda={i * 3} style={{display: 'inline-block', marginInlineEnd: '0.28em', color: a.sorot && k.toLowerCase().includes(a.sorot.toLowerCase()) ? t.aksen : undefined}}>{k}</Masuk>
        ))}
      </div>
      {besar ? garis : null}
      {a.sub ? <Masuk tunda={16} style={sub}><span dir="auto">{a.sub}</span></Masuk> : null}
    </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Perpindahan adegan bergantian: geser, zoom "kaca pembesar", sapuan emas
const Transisi: React.FC<{i: number; iris?: boolean; children: React.ReactNode}> = ({i, iris, children}) => {
  const f = useCurrentFrame();
  const {width} = useVideoConfig();
  if (i === 0) return <>{children}</>;
  if (iris) {
    const r = interpolate(f, [0, 13], [0, 130], {...clamp, easing: Easing.inOut(Easing.cubic)});
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{clipPath: `circle(${r}% at 50% 46%)`}}>{children}</AbsoluteFill>
        {f < 13 ? <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, transparent ${r * 0.7}%, rgba(201,150,46,.55) ${r * 0.72}%, transparent ${r * 0.78}%)`}} /> : null}
      </AbsoluteFill>
    );
  }
  const x = interpolate(f, [0, 9], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const gaya: React.CSSProperties = i % 3 === 1 ? {translate: `${(1 - x) * width * 0.35}px 0px`, opacity: x} : i % 3 === 2 ? {clipPath: `circle(${x * 120}% at 50% 45%)`} : {scale: String(1.18 - x * 0.18), opacity: x};
  return (
    <AbsoluteFill>
      <AbsoluteFill style={gaya}>{children}</AbsoluteFill>
      {i % 3 === 0 && f < 9 ? <div style={{position: 'absolute', top: 0, bottom: 0, width: width * 0.12, left: x * width * 1.12 - width * 0.12, background: t.aksen, opacity: 0.55}} /> : null}
    </AbsoluteFill>
  );
};

const Caption = () => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const c: any = p.caption;
  if (!c?.aktif) return null;
  const ms = (f / fps) * 1000;
  const n = c.kataPerHalaman ?? 4;
  const list = captions as {text: string; startMs: number; endMs: number}[];
  const halaman: (typeof list)[] = [];
  for (const k of list) {
    const h = halaman[halaman.length - 1];
    if (!h || h.length >= n || /[.!?؟]$/.test(h[h.length - 1].text) || k.startMs - h[h.length - 1].endMs > 500) halaman.push([k]);
    else h.push(k);
  }
  const h = halaman.find((x) => ms >= x[0].startMs && ms < x[x.length - 1].endMs + 250);
  if (!h) return null;
  const u = Math.min(width, height) / 1080;
  const bawah = c.posisi === 'tengah' ? height * 0.44 : height * (height > width ? 0.2 : 0.07);
  return (
    <div style={{position: 'absolute', bottom: bawah, left: width * 0.07, right: width * 0.07, textAlign: 'center'}}>
      <span dir="auto" style={{display: 'inline-block', background: 'rgba(0,0,0,0.78)', borderRadius: 20 * u, padding: `${12 * u}px ${28 * u}px`,
        fontFamily: t.isi, fontWeight: 800, fontSize: 58 * u, lineHeight: 1.4, color: '#fff'}}>
        {h.map((k, i) => <span key={i} style={{color: ms >= k.startMs && ms < k.endMs ? '#ffd23f' : '#fff'}}>{k.text}{' '}</span>)}
      </span>
    </div>
  );
};

// butiran kertas/film halus + vinyet agar tidak terasa datar
const Butiran = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{opacity: 0.09, mixBlendMode: 'multiply'}}>
        <filter id="butir"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={Math.floor(f / 3) % 6} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter="url(#butir)" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(0,0,0,.14))'}} />
    </AbsoluteFill>
  );
};

// ---- overlay SVG brand: bidang adegan `overlay: "wifi"` atau ["kamera","cek"] (maks. 2) ----
const cerah = (hex: string) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex ?? ''); if (!m) return true; const n = parseInt(m[1], 16); return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.5; };
const OverlayKartu: React.FC<{daftar: string[]; dur: number}> = ({daftar, dur}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const masuk = interpolate(f, [4, 16], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const keluarO = interpolate(f, [dur - 8, dur - 1], [1, 0], clamp);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: Math.min(masuk, keluarO)}}>
      {daftar.map((n, i) => (
        <div key={n} style={{position: 'absolute', top: height * 0.075, [daftar.length === 1 || i === 1 ? 'right' : 'left']: width * 0.09, scale: String(0.7 + 0.3 * masuk)}}>
          <OverlayAset nama={n as any} ukuran={180 * u} terang={!cerah(t.latar)} />
        </div>
      ))}
    </AbsoluteFill>
  );
};
const LapisOverlay: React.FC = () => {
  const {fps} = useVideoConfig();
  return (
    <>
      {p.adegan.map((a: any, i: number) => {
        const daftar: string[] = (Array.isArray(a.overlay) ? a.overlay : a.overlay ? [a.overlay] : []).slice(0, 2);
        if (!daftar.length) return null;
        const {from, dur} = jadwal(i);
        return <Sequence key={`ov${i}`} from={from} durationInFrames={dur}><OverlayKartu daftar={daftar} dur={dur} /></Sequence>;
      })}
    </>
  );
};

// Bahan panggang gaya sinema (dirender render.py sekali jadi PNG): isi adegan pada frame beku, dengan/tanpa filter gambar-pena.
export const PenaStill: React.FC<{i: number; mode: 'beku' | 'pena'}> = ({i, mode}) => {
  const {fps} = useVideoConfig();
  const a: any = (p as any).adegan[i];
  const {dur} = jadwal(i);
  const isi = <Freeze frame={dur - lamaBeku(a, dur, fps)}><Adegan a={a} dur={dur} /></Freeze>;
  if (mode === 'beku') return <AbsoluteFill>{isi}</AbsoluteFill>;
  return <><FilterPena /><AbsoluteFill style={{filter: 'url(#pena)'}}>{isi}</AbsoluteFill></>;
};

export const Video = () => {
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const f = useCurrentFrame();
  const u = Math.min(width, height) / 1080;
  return (
    <AbsoluteFill>
      {sinema ? null : <Latar t={t} motif={(p as any).motif ?? t.motif ?? ''} benih={p.judul} />}
      {p.adegan.map((a: any, i: number) => {
        const {from, dur} = jadwal(i);
        const terakhir = i === p.adegan.length - 1;
        if (sinema) return <Sequence key={i} from={from} durationInFrames={dur + (terakhir ? 0 : REMBES)}><Halaman a={a} i={i} dur={dur} terakhir={terakhir}><Adegan a={a} dur={dur} /></Halaman></Sequence>;
        return <Sequence key={i} from={from} durationInFrames={dur}><Transisi i={i} iris={a.jenis === 'kasus' || a.jenis === 'sorot' || a.jenis === 'berkas'}><Adegan a={a} dur={dur} /></Transisi></Sequence>;
      })}
      <LapisOverlay />
      {(p as any).tekstur === false ? null : sinema ? <FilmTua /> : <Butiran />}
      <Caption />
      {p.watermark ? <div style={{position: 'absolute', top: height * (sinema ? 0.027 : 0.045), width: '100%', textAlign: 'center', fontFamily: t.judul, fontSize: 32 * u, letterSpacing: 6 * u, color: t.teks, opacity: 0.6}}>{p.watermark}</div> : null}
      <div style={{position: 'absolute', top: 0, left: 0, height: 8 * u, width: `${(f / durationInFrames) * 100}%`, background: t.aksen}} />
    </AbsoluteFill>
  );
};
