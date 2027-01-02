import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import captions from './captions.json';
import {TEMA, Tema} from './tema';
import {CUSTOM} from './custom';
import {Karakter, Potret} from './karakter';
import {Ilustrasi} from './ilustrasi';
import {Latar} from './latar';
import {DETEKTIF} from './detektif';
import {Benda} from './aset';
import {PERAGA} from './peraga';
import {PROMO} from './promosi';
import {BUKTI3D} from './bukti3d';
import {Denyut, HIDUP, LapisanSinema} from './hidup';
import {FilmTua, Halaman, REMBES, TEMA_SINEMA, sinemaAktif} from './tinta';
import {Isi, Pas, Ruang, pakaiTokoh, tata, useRuang} from './tata';
import {Kepala} from './kepala';
import {PanelTeks} from './panel';
import {gerakTokoh} from './gerak';
import {Ruang3D, ruangAktif} from './ruang';
import {Tempel} from './tempel';
import {Baki, HalamanPapan, Lembar, adaBaki, TEMA_PAPAN, papanAktif, stiker} from './papan';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
// huruf Arab tampak lebih kecil daripada Latin pada ukuran yang sama: dibesarkan agar harakat terbaca di HP
const arab = (s: unknown, n: number) => Math.round(/[\u0600-\u06FF]/.test(String(s)) ? n * 1.35 : n);
const sinema = sinemaAktif(p);
const papan = papanAktif(p);
// promosi: tanpa debu/cahaya di atas gambar agar warna barang sama dengan aslinya
const promo = (p as any).mode === 'promosi';
const t: Tema = {...(papan ? TEMA_PAPAN : sinema ? TEMA_SINEMA : (TEMA[p.tema] ?? TEMA.kasus)), ...((p as any).warna ?? {})};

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

// 'ketik': huruf muncul satu per satu (kata utuh untuk huruf Arab agar sambungannya tidak putus); 'tirai': disingkap
const TeksAnimasi: React.FC<{a: any}> = ({a}) => {
  const f = useCurrentFrame();
  const teks = String(a.teks);
  const warna = (k: string) => (a.sorot && k.toLowerCase().includes(a.sorot.toLowerCase()) ? t.aksen : undefined);
  if (a.animasi === 'tirai') {
    const q = interpolate(f, [4, 30], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
    return <span dir="auto" style={{display: 'inline-block', clipPath: /[\u0600-\u06FF]/.test(teks) ? `inset(-20% 0 -20% ${(1 - q) * 100}%)` : `inset(-20% ${(1 - q) * 100}% -20% 0)`}}>{teks.split(' ').map((k, i) => <span key={i} style={{color: warna(k)}}>{k} </span>)}</span>;
  }
  const arab = /[\u0600-\u06FF]/.test(teks);
  let n = 0;
  return (
    <span dir="auto">
      {teks.split(' ').map((k, i) => {
        const awal = n; n += arab ? 4 : k.length + 1;
        return <React.Fragment key={i}><span style={{display: 'inline-block', color: warna(k)}}>{arab ? <span style={{opacity: f > 4 + awal ? 1 : 0}}>{k}</span> : [...k].map((h, j) => <span key={j} style={{opacity: f > 4 + awal + j ? 1 : 0}}>{h}</span>)}</span>{' '}</React.Fragment>;
      })}
    </span>
  );
};

// adegan custom di dalam lembar: kotak setinggi ruang yang tersisa
const CustomRuang: React.FC<{C: any; a: any}> = ({C, a}) => {
  const r = useRuang();
  return <div style={{width: r.w, height: r.h, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}><C a={a} t={t} /></div>;
};

const Adegan: React.FC<{a: any; dur: number; sambung?: boolean}> = ({a, dur, sambung}) => {
  const f = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const keluar = sinema ? 1 : interpolate(f, [dur - 6, dur], [1, 0], clamp);
  const judul: React.CSSProperties = {fontFamily: t.judul, fontSize: 104, lineHeight: /[\u0600-\u06FF]/.test(String(a.teks)) ? 1.65 : 1.12, fontWeight: 900, letterSpacing: /[\u0600-\u06FF]/.test(String(a.teks)) ? 0 : '-0.012em', ...(sinema ? {textShadow: '0 2px 0 rgba(255,255,255,.7), 0 -1px 0 rgba(26,23,20,.12)'} : {})};
  const sub: React.CSSProperties = {fontSize: 54, lineHeight: 1.4, fontWeight: 500, marginTop: 28};
  const gw = interpolate(f, [8, 28], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const garis = sinema ? (
    <svg width={340 } height={30 } viewBox="0 0 340 30" style={{display: 'block', margin: `${30 }px auto 0`, overflow: 'visible'}}>
      <path d="M0 15H146" stroke={t.aksen} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - gw} />
      <path d="M340 15H194" stroke={t.aksen} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - gw} />
      <path d="M170 3L182 15L170 27L158 15Z" fill={t.aksen} transform={`translate(170 15) scale(${gw}) translate(-170 -15)`} />
    </svg>
  ) : <div style={{height: 10, background: t.aksen, width: interpolate(f, [8, 26], [0, 260], {...clamp, easing: Easing.out(Easing.cubic)}), margin: `${30 }px auto 0`}} />;
  const ada = pakaiTokoh(a, width, height);
  const baki = adaBaki(a, width, height);
  const tl = tata(width, height, ada, a.posisi === 'kiri', baki);
  const kanan = a.posisi !== 'kiri';
  const tempel = papan ? spring({frame: f - 6, fps, config: {damping: 13, mass: 0.7}}) : 1;
  const penuh = a.tampil === 'penuh';
  const tokoh = a.karakter && tl.tokoh ? (
    <div style={{position: 'absolute', inset: 0, opacity: keluar, ...(papan ? {filter: stiker(u), translate: `0px ${(1 - tempel) * 260 * u}px`, rotate: `${(1 - tempel) * (kanan ? 7 : -7)}deg`, transformOrigin: '50% 100%'} : {})}}>
      <Pas kotak={tl.tokoh} bawah hanyaLebar={!penuh}>
        <div style={a.gerak === false ? undefined : gerakTokoh(f, dur, fps, kanan, 1)}>
        {penuh ? <div style={{paddingBottom: 40 * u}}><Karakter tokoh={a.karakter} pose={a.pose} tinggi={tl.tokoh.h * 0.9} cermin={!kanan} /></div>
          : <Potret tokoh={a.karakter} pose={a.pose} tinggi={tl.tokoh.h * (a.karakter === 'duo' ? 0.95 : 1.35)} cermin={!kanan} />}
        </div>
      </Pas>
    </div>
  ) : null;
  // lembar bukti: label petunjuk dan cap penutup
  const lembar = {benih: String(a.id), label: a.label ?? (a.petunjuk ? `BUKTI ${String.fromCharCode(64 + Number(a.petunjuk))}` : undefined),
    cap: a.cap ?? (a.jenis === 'penutup' ? 'TERPECAHKAN' : undefined), capMulai: Math.round(Math.min(dur * 0.45, 1.2 * fps)), capWarna: a.jenis === 'penutup' ? '#1f5c4d' : undefined};
  // tumpuk(isi): isi adegan di wilayahnya, tokoh di wilayahnya
  const tumpuk = (anak: React.ReactNode) => (
    <AbsoluteFill style={{color: t.teks, fontFamily: t.isi}}>
      <Tempel no={a.no} opacity={keluar}><Isi kotak={tl.isi} nama={a.id}>{papan ? <Lembar {...lembar}>{anak}</Lembar> : anak}</Isi></Tempel>
      {tokoh}
    </AbsoluteFill>
  );
  const tinggiIsi = tl.isi.h / u;
  const ukGbr = Math.min(ada ? 340 : 440, tinggiIsi * 0.36);
  // benda yang sama dengan adegan sebelumnya tidak muncul ulang: ia terbang dari tengah layar ke tempat barunya
  const bawa = sambung ? interpolate(f, [2, 22], [1, 0], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 0;
  const tunda = sambung ? -30 : 4;
  const Terbawa: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{marginBottom: 30 * u, translate: `0px ${bawa * 260}px`, scale: String(1 + 0.7 * bawa)}}>{children}</div>;
  const gbr = a.benda ? <Terbawa><Benda nama={a.benda} ukuran={ukGbr} tunda={tunda} /></Terbawa> : a.ilustrasi ? <Terbawa><Ilustrasi nama={a.ilustrasi} ukuran={ukGbr} warna={t.aksen} tunda={tunda} /></Terbawa> : null;

  if (a.jenis === 'langkah') {
    return (
      tumpuk(<>
          <Masuk style={{background: t.aksen, color: t.latar2, borderRadius: 99, padding: `${10 }px ${36 }px`, fontSize: 40, fontWeight: 800}}>LANGKAH {a.nomor}{a.dari ? ` / ${a.dari}` : ''}</Masuk>
          <Masuk tunda={5} style={{...judul, fontSize: 74, margin: `${28 }px 0`}}><span dir="auto">{a.teks}</span></Masuk>
          {a.file ? <Masuk tunda={10} style={{width: '100%', height: tinggiIsi * 0.34, overflow: 'hidden', borderRadius: 24, border: `5px solid ${t.aksen}`}}><Media a={{pas: 'utuh', ...a}} dur={dur} /></Masuk> : gbr}
          {a.sub ? <Masuk tunda={16} style={sub}><span dir="auto">{a.sub}</span></Masuk> : null}
      </>)
    );
  }
  if (a.jenis === 'banding') {
    const kartu = (ok: boolean, isi: string, tunda: number) => (
      <Masuk tunda={tunda} style={{display: 'flex', alignItems: 'center', gap: 28, width: '100%', marginTop: 40, padding: 40, borderRadius: (sinema ? 10 : 24), background: sinema ? (ok ? '#2f5d46' : t.aksen) : (ok ? '#1f7a4d' : '#b3261e'), color: '#fff', textAlign: 'left', boxSizing: 'border-box',
        ...(sinema ? {boxShadow: `${8 }px ${8 }px 0 rgba(26,23,20,.22)`, rotate: ok ? '0.8deg' : '-1deg', border: `${3 }px solid rgba(26,23,20,.55)`} : {})}}>
        <Ilustrasi nama={ok ? 'cek' : 'silang'} ukuran={130 } warna="#fff" tunda={tunda} />
        <span dir="auto" style={{fontSize: arab(isi, 60), fontWeight: 800, lineHeight: 1.45, flex: 1}}>{isi}</span>
      </Masuk>
    );
    return (
      tumpuk(<>
          <Masuk style={{...judul, fontSize: 88 }}>{a.teks}</Masuk>
          {kartu(false, a.salah, 8)}
          {kartu(true, a.benar, Math.max(20, Math.floor(dur * 0.4)))}
      </>)
    );
  }

  if (a.jenis === 'gambar') {
    return (
      <AbsoluteFill style={{opacity: keluar}}>
        <AbsoluteFill style={{overflow: 'hidden'}}><Media a={a} dur={dur} penuh /></AbsoluteFill>
        {a.teks ? (
          <Pas kotak={{...tl.isi, h: tl.isi.h * 0.3}} zoom={u} lebar={tl.isi.w / u}>
            <Masuk style={{...judul, fontSize: 72, background: t.latar, color: t.teks, padding: '16px 34px', borderRadius: 18}}>{a.teks}</Masuk>
          </Pas>
        ) : null}
      </AbsoluteFill>
    );
  }
  const D = DETEKTIF[a.jenis] ?? PERAGA[a.jenis] ?? HIDUP[a.jenis] ?? PROMO[a.jenis] ?? BUKTI3D[a.jenis];
  // pembuka menata dirinya sendiri (getar dan sorot memenuhi layar)
  if (D && a.jenis === 'pembuka') return <AbsoluteFill style={{opacity: keluar, color: t.teks, fontFamily: t.isi}}><Tempel no={a.no} opacity={1}><D a={a} t={t} dur={dur} /></Tempel>{tokoh}</AbsoluteFill>;
  if (D) return tumpuk(<D a={a} t={t} dur={dur} />);
  if (a.jenis === 'custom') {
    const C = CUSTOM[a.nama];
    if (!C) throw new Error(`Adegan custom "${a.nama}" belum didaftarkan di custom.tsx`);
    return ( // adegan custom dikurung di wilayah isi agar tidak menimpa tokoh, caption, atau kepala
      <AbsoluteFill>
        {tokoh}
        {papan ? <Tempel no={a.no} opacity={keluar}><Isi kotak={tl.isi} nama={a.id}><Lembar {...lembar}><CustomRuang C={C} a={a} /></Lembar></Isi></Tempel>
        : <div style={{position: 'absolute', left: tl.isi.x, top: tl.isi.y, width: tl.isi.w, height: tl.isi.h, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: keluar}}>
          <Ruang.Provider value={{w: tl.isi.w / u, h: tl.isi.h / u}}><C a={a} t={t} /></Ruang.Provider>
        </div>}
      </AbsoluteFill>
    );
  }
  if (a.jenis === 'daftar') {
    const jeda = Math.max(8, Math.floor((dur * 0.6) / a.butir.length));
    return (
      tumpuk(<>
        <Masuk style={{...judul, fontSize: 80 }}>{a.teks}</Masuk>
        {garis}
        <div style={{width: '100%', marginTop: 40 }}>
          {a.butir.map((b: string, i: number) => (
            <Masuk key={i} tunda={14 + i * jeda} style={{...sub, display: 'flex', alignItems: 'center', gap: 28, textAlign: 'left', padding: `${20 }px ${30 }px`, marginTop: (i ? 22 : 28),
              ...(sinema ? {borderRadius: 10, border: `${3 }px solid rgba(26,23,20,.8)`, background: '#fbfaf5', boxShadow: `${7 }px ${7 }px 0 rgba(26,23,20,.16)`, rotate: `${i % 2 ? 0.6 : -0.6}deg`}
                : {borderRadius: 20, border: `${4 }px solid ${t.aksen}`, background: 'rgba(127,127,127,0.12)'})}}>
              {sinema ? <span style={{flex: 'none', width: 70, height: 70, borderRadius: 99, background: t.aksen, color: '#fbfaf5', display: 'grid', placeItems: 'center', fontFamily: t.judul, fontWeight: 800, fontSize: 44, boxShadow: `inset 0 0 0 ${4 }px rgba(251,250,245,.35)`}}>{i + 1}</span> : <b style={{color: t.aksen}}>{i + 1}</b>}<span dir="auto" style={{fontWeight: 800, fontSize: arab(b, 54)}}>{b}</span>
            </Masuk>
          ))}
        </div>
      </>)
    );
  }
  if (a.jenis === 'angka') {
    const n = Math.round(interpolate(f, [0, Math.min(dur * 0.7, 2 * fps)], [0, a.nilai], {...clamp, easing: Easing.out(Easing.cubic)}));
    return (
      tumpuk(<>
        {gbr}
        <Masuk style={{...judul, fontSize: 230, color: t.aksen}}>{a.awalan ?? ''}{n.toLocaleString('id-ID')}{a.akhiran ?? ''}</Masuk>
        <Masuk tunda={10} style={sub}>{a.teks}</Masuk>
      </>)
    );
  }
  // judul | teks | kutipan | penutup
  const besar = a.jenis === 'judul' || a.jenis === 'penutup';
  const bingkai = papan ? a.panel : undefined; // hanya membungkus tulisan
  return tumpuk(<>
      {gbr}
      {a.file ? <Masuk style={{width: '80%', height: tinggiIsi * 0.3, marginBottom: 40, overflow: 'hidden', borderRadius: 24 }}><Media a={a} dur={dur} /></Masuk> : null}
      <PanelTeks jenis={bingkai}>
      {a.jenis === 'kutipan' ? <div style={{...judul, fontSize: 200, color: t.aksen, height: 140 }}>“</div> : null}
      <div dir="auto" style={{...judul, fontSize: arab(a.teks, String(a.teks).length > 70 ? 60 : String(a.teks).length > 42 ? (besar ? 84 : 66) : besar ? 112 : 76)}}>
        {a.animasi === 'ketik' || a.animasi === 'tirai' ? <TeksAnimasi a={a} /> : String(a.teks).split(' ').map((k, i) => (
          <Masuk key={i} tunda={i * 3} style={{display: 'inline-block', marginInlineEnd: '0.28em', color: a.sorot && k.toLowerCase().includes(a.sorot.toLowerCase()) ? t.aksen : undefined}}>{k}</Masuk>
        ))}
      </div>
      {besar ? garis : null}
      {a.sub ? <Masuk tunda={16} style={sub}><span dir="auto">{a.sub}</span></Masuk> : null}
      </PanelTeks>
    </>);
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
  const s = f / fps;
  const ad: any = (p.adegan as any[]).find((a) => s >= a.mulai && s < a.selesai) ?? {};
  const kotak = tata(width, height, pakaiTokoh(ad, width, height), ad.posisi === 'kiri').caption;
  return (
    <Pas kotak={kotak} zoom={u} lebar={kotak.w / u}>
      <span dir="auto" style={{display: 'inline-block', ...(papan ? {background: 'rgba(28,18,8,0.86)', borderBottom: '5px solid #c99a3b', borderRadius: 14, boxShadow: '0 10px 22px rgba(20,10,0,.35)'} : {background: 'rgba(0,0,0,0.8)', borderRadius: 20}), padding: '10px 26px',
        fontFamily: t.isi, fontWeight: 800, fontSize: 56, lineHeight: 1.3, color: '#fff'}}>
        {h.map((k, i) => <span key={i} style={{color: ms >= k.startMs && ms < k.endMs ? '#ffd23f' : '#fff'}}>{k.text}{' '}</span>)}
      </span>
    </Pas>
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
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(0,0,0,.06))'}} />
    </AbsoluteFill>
  );
};

export const Video = () => {
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const f = useCurrentFrame();
  const u = Math.min(width, height) / 1080;
  return (
    <AbsoluteFill>
      {sinema ? null : <Latar t={t} motif={(p as any).motif ?? t.motif ?? ''} benih={p.judul} />}
      {papan && (p.adegan as any[]).some((a) => ruangAktif(a)) ? <Ruang3D adegan={p.adegan} /> : null}
      {p.adegan.map((a: any, i: number) => {
        const from = Math.round(a.mulai * fps);
        const dur = Math.max(1, Math.round(a.selesai * fps) - from);
        const terakhir = i === p.adegan.length - 1;
        if (papan) return <Sequence key={i} from={from} durationInFrames={dur + (terakhir ? 0 : REMBES)}><HalamanPapan i={i} a={a} sebelum={p.adegan[i - 1]} lanjut={p.adegan[i + 1]} mulai={from} dur={dur}><Adegan a={{...a, id: `adegan ${i}`, no: i}} dur={dur} sambung={i > 0 && !!(a.benda || a.ilustrasi) && (a.benda || a.ilustrasi) === ((p.adegan as any[])[i - 1].benda || (p.adegan as any[])[i - 1].ilustrasi)} />{adaBaki(a, width, height) ? <Baki kini={a.petunjuk} /> : null}</HalamanPapan></Sequence>;
        if (sinema) return <Sequence key={i} from={from} durationInFrames={dur + (terakhir ? 0 : REMBES)}><Halaman a={{...a, promo}} i={i} mulai={from} dur={dur} terakhir={terakhir}><Denyut a={a}><Adegan a={{...a, id: `adegan ${i}`, no: i}} dur={dur} /></Denyut></Halaman></Sequence>;
        return <Sequence key={i} from={from} durationInFrames={dur}><Transisi i={i} iris={a.jenis === 'kasus' || a.jenis === 'sorot' || a.jenis === 'berkas'}><Adegan a={{...a, id: `adegan ${i}`, no: i}} dur={dur} /></Transisi></Sequence>;
      })}
      {promo || (p as any).tekstur === false || papan ? null : sinema ? <FilmTua /> : <Butiran />}
      {promo || papan || (p as any).lapisan === false ? null : <LapisanSinema t={t} />}
      <Caption />
      <Kepala t={t} />
      <div style={{position: 'absolute', top: 0, left: 0, height: 8 * u, width: `${(f / durationInFrames) * 100}%`, background: t.aksen}} />
    </AbsoluteFill>
  );
};
