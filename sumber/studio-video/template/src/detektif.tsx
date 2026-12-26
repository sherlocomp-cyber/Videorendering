// Adegan bergaya penyelidikan: papan (benang merah), berkas (map + stempel), sorot (kaca pembesar),
// jejak (alur langkah dengan tapak sepatu), telegram (teks diketik).
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Ilustrasi} from './ilustrasi';
import {Benda} from './aset';
import type {Tema} from './tema';
import p from './proyek.json';

import {BUTIR} from './tekstur';
import {useRuang} from './tata';
const SERAT = `linear-gradient(rgba(243,234,212,.78), rgba(243,234,212,.6)), ${BUTIR}`.replace(/rgba\(243,234,212,\.(78|6)\)/g, 'rgba(255,250,235,.55)');
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MERAH = '#b3261e', KERTAS = '#f3ead4', TINTA = '#221d16';
type P = {a: any; t: Tema; dur: number};

export const usePas = () => {
  const {fps} = useVideoConfig();
  const f = useCurrentFrame();
  const {w, h} = useRuang();  // ukuran ruang isi, bukan layar: komponen tidak bisa keluar dari wilayahnya
  const muncul = (tunda: number) => spring({frame: f - tunda, fps, config: {damping: 13, mass: 0.6}});
  return {f, u: 1, width: w, height: h, tegak: h > w * 0.8, muncul};
};

export const Tokoh = React.createContext<any>(null);
export const Bingkai: React.FC<{t: Tema; judul?: string; children: React.ReactNode}> = ({t, judul, children}) => {
  const {muncul} = usePas();
  return (
    <div style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', color: t.teks, fontFamily: t.isi}}>
      {judul ? <div dir="auto" style={{fontFamily: t.judul, fontSize: 76, lineHeight: 1.2, textAlign: 'center', marginBottom: 40, opacity: Math.min(1, muncul(0))}}>{judul}</div> : null}
      {children}
    </div>
  );
};

const Papan: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, height, tegak, muncul} = usePas();
  const butir: string[] = (a.butir ?? []).slice(0, 4);
  const w = width, h = Math.max(440, Math.min(tegak ? 820 : 620, height - 180));
  const kw = w * (tegak ? 0.48 : 0.24), kh = 200 * u;
  const titik = butir.map((_, i) => tegak
    ? [i % 2 ? w - kw / 2 : kw / 2, kh / 2 + (i * (h - kh)) / Math.max(1, butir.length - 1)]
    : [kw / 2 + (i * (w - kw)) / Math.max(1, butir.length - 1), i % 2 ? h - kh / 2 : kh / 2]);
  const jeda = Math.max(10, Math.floor((dur * 0.6) / Math.max(1, butir.length)));
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{position: 'relative', width: w, height: h}}>
        {butir.map((b, i) => {
          const s = muncul(8 + i * jeda);
          return (
            <div key={i} style={{position: 'absolute', left: titik[i][0] - kw / 2, top: titik[i][1] - kh / 2, width: kw, height: kh, backgroundColor: KERTAS, backgroundImage: SERAT, color: TINTA, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 22 * u, boxSizing: 'border-box', fontFamily: t.judul, fontSize: 42 * u, lineHeight: 1.25, border: '1.5px solid rgba(60,45,25,.35)', boxShadow: `0 ${10 * u}px ${24 * u}px rgba(0,0,0,.4)`, rotate: `${(random('p' + i) - 0.5) * 8}deg`, scale: String(1.3 - 0.3 * s), opacity: Math.min(1, s)}}>
              <span dir="auto">{b}</span>
            </div>
          );
        })}
        <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          {titik.slice(1).map((q, i) => {
            const g = interpolate(f, [8 + (i + 1) * jeda - 8, 8 + (i + 1) * jeda + 6], [0, 1], clamp);
            const [x, y] = titik[i];
            return <line key={i} x1={x} y1={y - kh / 2 + 14 * u} x2={x + (q[0] - x) * g} y2={y - kh / 2 + 14 * u + (q[1] - y) * g} stroke={MERAH} strokeWidth={5 * u} opacity={g ? 0.9 : 0} />;
          })}
          {titik.map(([x, y], i) => <circle key={i} cx={x} cy={y - kh / 2 + 14 * u} r={16 * u} fill={MERAH} stroke="#fff" strokeWidth={3 * u} opacity={muncul(8 + i * jeda) > 0.5 ? 1 : 0} />)}
        </svg>
      </div>
    </Bingkai>
  );
};

const Berkas: React.FC<P> = ({a, t, dur}) => {
  const {u, width, muncul} = usePas();
  const cap = muncul(Math.floor(dur * 0.5));
  const s = muncul(0);
  return (
    <Bingkai t={t}>
      <div style={{position: 'relative', width: Math.min(width - 24, 900), translate: `0px ${(1 - s) * 200 * u}px`, rotate: '-1.5deg'}}>
        <div style={{display: 'inline-block', background: '#c9a96a', color: TINTA, fontFamily: t.judul, fontSize: 40 * u, padding: `${12 * u}px ${40 * u}px`, borderRadius: `${18 * u}px ${18 * u}px 0 0`}}>BERKAS KASUS {a.nomor ?? '01'}</div>
        <div style={{backgroundColor: KERTAS, backgroundImage: SERAT, color: TINTA, padding: 56 * u, borderTop: `${16 * u}px solid #c9a96a`, boxShadow: `0 ${16 * u}px ${40 * u}px rgba(0,0,0,.45)`}}>
          <div dir="auto" style={{fontFamily: t.judul, fontSize: 80 * u, lineHeight: 1.2}}>{a.teks}</div>
          {a.sub ? <div dir="auto" style={{fontSize: 46 * u, lineHeight: 1.45, marginTop: 30 * u, fontWeight: 500}}>{a.sub}</div> : null}
          <div style={{height: 110 * u}} />
        </div>
        <div style={{position: 'absolute', right: 30 * u, bottom: 30 * u, border: `${8 * u}px double ${MERAH}`, color: MERAH, fontFamily: t.judul, fontSize: 56 * u, padding: `${8 * u}px ${24 * u}px`, rotate: '-9deg', scale: String(2.4 - 1.4 * cap), opacity: Math.min(1, cap) * 0.92}}>{a.cap ?? 'TERPECAHKAN'}</div>
      </div>
    </Bingkai>
  );
};

const Sorot: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, height} = usePas();
  const w = width, r = 190 * u, h = Math.max(380, Math.min(560, height - 170));
  const x = interpolate(f, [0, dur * 0.3, dur * 0.55], [r * 0.4, w - r, w / 2], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const besar = interpolate(f, [dur * 0.6, dur * 0.75], [r, w], clamp);
  const isi = (warna: string, skala: number) => (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: t.judul, fontSize: 100 * u, lineHeight: 1.25, color: warna, scale: String(skala)}}><span dir="auto">{a.rahasia}</span></AbsoluteFill>
  );
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{position: 'relative', width: w, height: h}}>
        <AbsoluteFill style={{filter: `blur(${18 * u}px)`, opacity: 0.45}}>{isi(t.teks, 1)}</AbsoluteFill>
        <AbsoluteFill style={{clipPath: `circle(${besar}px at ${x}px ${h / 2}px)`}}>
          <AbsoluteFill style={{background: KERTAS}} />
          {isi(TINTA, 1)}
        </AbsoluteFill>
        {besar <= r * 1.05 ? (
          <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <circle cx={x} cy={h / 2} r={r} fill="none" stroke={t.aksen} strokeWidth={26 * u} />
            <line x1={x + r * 0.72} y1={h / 2 + r * 0.72} x2={x + r * 1.35} y2={h / 2 + r * 1.35} stroke={t.aksen} strokeWidth={46 * u} strokeLinecap="round" />
          </svg>
        ) : null}
      </div>
    </Bingkai>
  );
};

const Jejak: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, height, muncul} = usePas();
  const datar = height < width * 0.8;
  const butir: string[] = (a.butir ?? []).slice(0, 4);
  const jeda = Math.max(14, Math.floor((dur * 0.7) / Math.max(1, butir.length)));
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{width: datar ? width - 30 : Math.min(width - 30, 920), ...(datar ? {display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, textAlign: 'left'} : {})}}>
        {butir.map((b, i) => (
          <React.Fragment key={i}>
            {i && !datar ? (
              <div style={{height: 100 * u, display: 'flex', justifyContent: 'center', gap: 10 * u}}>
                {[0, 1, 2].map((j) => <div key={j} style={{width: 34 * u, height: 52 * u, borderRadius: '50%', background: t.aksen, marginTop: j * 26 * u, rotate: j % 2 ? '160deg' : '200deg', opacity: f > 6 + i * jeda - 12 + j * 4 ? 0.85 : 0}} />)}
              </div>
            ) : null}
            <div style={{display: 'flex', alignItems: 'center', gap: 28 * u, border: `${5 * u}px solid ${t.aksen}`, borderRadius: 20 * u, padding: `${24 * u}px ${32 * u}px`, background: t.latar2, fontSize: 48 * u, fontWeight: 800, opacity: Math.min(1, muncul(6 + i * jeda)), scale: String(0.8 + 0.2 * muncul(6 + i * jeda))}}>
              <span style={{fontFamily: t.judul, color: t.aksen}}>{i + 1}</span><span dir="auto">{b}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </Bingkai>
  );
};

const Telegram: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width} = usePas();
  const teks = String(a.teks ?? '');
  const n = Math.floor(interpolate(f, [8, Math.max(20, dur * 0.65)], [0, teks.length], clamp));
  return (
    <Bingkai t={t}>
      <Ilustrasi nama={a.ilustrasi ?? 'surat'} ukuran={230 * u} warna={t.aksen} />
      <div style={{width: Math.min(width - 30, 920), marginTop: 40 * u, backgroundColor: KERTAS, backgroundImage: SERAT, color: TINTA, padding: 52 * u, boxSizing: 'border-box', borderTop: `${14 * u}px double ${TINTA}`, borderBottom: `${14 * u}px double ${TINTA}`, fontFamily: t.judul, fontSize: 64 * u, lineHeight: 1.45}}>
        {/* sisa teks disembunyikan agar tata letak tidak bergeser */}
        <span dir="auto">{teks.slice(0, n)}<span style={{color: MERAH}}>{Math.floor(f / 8) % 2 ? '' : '|'}</span><span style={{visibility: 'hidden'}}>{teks.slice(n)}</span></span>
      </div>
    </Bingkai>
  );
};

// Kartu judul seri: "KASUS #07" + pertanyaan + benda
const Kasus: React.FC<P> = ({a, t}) => {
  const {u, height, muncul} = usePas();
  return (
    <Bingkai t={t}>
      <Benda nama={a.benda ?? 'kaca'} ukuran={Math.min(380, height * 0.36)} />
      <div style={{marginTop: 40 * u, border: `${6 * u}px double ${t.aksen}`, color: t.aksen, fontFamily: t.judul, fontSize: 52 * u, padding: `${8 * u}px ${34 * u}px`, scale: String(2 - muncul(6)), opacity: Math.min(1, muncul(6))}}>KASUS #{a.nomor ?? '01'}</div>
      <div dir="auto" style={{fontFamily: t.judul, fontSize: 112 * u, lineHeight: 1.15, textAlign: 'center', marginTop: 34 * u}}>{a.teks}</div>
    </Bingkai>
  );
};

// Daftar tersangka: dicoret satu per satu, pelakunya dilingkari
const Tersangka: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, muncul} = usePas();
  const butir: string[] = (a.butir ?? []).slice(0, 4);
  const pelaku: number = (a.pelaku ?? butir.length) - 1;
  const lain = butir.map((_, i) => i).filter((i) => i !== pelaku);
  const langkah = (dur * 0.45) / Math.max(1, lain.length);
  const akhir = dur * 0.68;
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{width: Math.min(width - 40, 900)}}>
        {butir.map((b, i) => {
          const coret = i === pelaku ? 0 : interpolate(f - (dur * 0.2 + lain.indexOf(i) * langkah), [0, 9], [0, 1], clamp);
          const tangkap = i === pelaku ? interpolate(f, [akhir, akhir + 10], [0, 1], clamp) : 0;
          return (
            <div key={i} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 28 * u, backgroundColor: KERTAS, backgroundImage: SERAT, color: TINTA, borderRadius: 14 * u, padding: `${26 * u}px ${32 * u}px`, marginTop: 24 * u, fontFamily: t.judul, fontSize: 52 * u, opacity: Math.min(1, muncul(4 + i * 4)), filter: `grayscale(${coret * 0.8}) brightness(${1 - coret * 0.04})`, border: '1.5px solid rgba(60,45,25,.4)', scale: String(1 + tangkap * 0.06), boxShadow: tangkap ? `0 0 0 ${10 * u * tangkap}px ${MERAH}` : `0 ${8 * u}px ${20 * u}px rgba(0,0,0,.35)`}}>
              <span style={{color: MERAH}}>{String.fromCharCode(65 + i)}</span><span dir="auto">{b}</span>
              <div style={{position: 'absolute', left: 24 * u, top: '50%', height: 9 * u, width: `calc(${coret * 100}% - ${48 * u}px)`, background: MERAH, opacity: coret ? 1 : 0, rotate: '-2deg'}} />
              {tangkap ? <div style={{position: 'absolute', right: 20 * u, border: `${6 * u}px double ${MERAH}`, color: MERAH, padding: `0 ${14 * u}px`, fontSize: 40 * u, rotate: '-8deg', scale: String(2 - tangkap)}}>PELAKU</div> : null}
            </div>
          );
        })}
      </div>
    </Bingkai>
  );
};

// Ajak penonton menebak: pilihan + hitung mundur 3-2-1, jawaban dibuka
const Tebak: React.FC<P> = ({a, t, dur}) => {
  const {f, u, width, muncul} = usePas();
  const {fps} = useVideoConfig();
  const butir: string[] = (a.butir ?? []).slice(0, 3);
  const buka = Math.min(dur - fps, 4 * fps);
  const sisa = Math.ceil((buka - f) / fps);
  const lewat = f >= buka;
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{height: 150 * u, width: 150 * u, flex: 'none', borderRadius: '50%', border: `${12 * u}px solid ${t.aksen}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: t.judul, fontSize: 84 * u, color: t.aksen, scale: String(lewat ? 1 : 1 + 0.12 * Math.max(0, 1 - ((buka - f) % fps === 0 ? 0 : (f % fps)) / 8))}}>{lewat ? '!' : Math.min(3, sisa)}</div>
      <div style={{width: Math.min(width - 40, 900), marginTop: 20 * u}}>
        {butir.map((b, i) => {
          const benar = lewat && i === (a.jawaban ?? 1) - 1;
          return <div key={i} style={{marginTop: 24 * u, padding: `${24 * u}px ${32 * u}px`, borderRadius: 18 * u, fontSize: 52 * u, fontWeight: 800, backgroundColor: benar ? '#1f7a4d' : KERTAS, backgroundImage: SERAT, color: benar ? '#fff' : TINTA, opacity: Math.min(1, muncul(4 + i * 5)), filter: lewat && !benar ? 'grayscale(.8) opacity(.75)' : 'none', border: '1.5px solid rgba(60,45,25,.4)', scale: String(benar ? 1.05 : 1)}}><span dir="auto">{String.fromCharCode(65 + i)}. {b}</span></div>;
        })}
      </div>
    </Bingkai>
  );
};

// Rantai deduksi: petunjuk -> petunjuk -> kesimpulan
const Deduksi: React.FC<P> = ({a, t, dur}) => {
  const {u, width, height, muncul} = usePas();
  const datar = height < width * 0.8;
  const butir: string[] = (a.butir ?? []).slice(0, 3);
  const jeda = Math.max(12, Math.floor((dur * 0.55) / (butir.length + 1)));
  const kotak = (isi: string, tunda: number, akhir: boolean) => (
    <div style={{width: '100%', boxSizing: 'border-box', textAlign: 'center', padding: `${24 * u}px ${30 * u}px`, borderRadius: 16 * u, backgroundColor: akhir ? t.aksen : KERTAS, backgroundImage: SERAT, border: '1.5px solid rgba(60,45,25,.4)', color: TINTA, fontFamily: t.judul, fontSize: (akhir ? 66 : 48) * u, lineHeight: 1.3, opacity: Math.min(1, muncul(tunda)), scale: String(0.7 + 0.3 * muncul(tunda))}}><span dir="auto">{isi}</span></div>
  );
  const panah = (tunda: number) => <div style={{fontSize: 58 * u, lineHeight: 1.4, color: t.aksen, textAlign: 'center', opacity: Math.min(1, muncul(tunda))}}>▼</div>;
  return (
    <Bingkai t={t} judul={a.teks}>
      <div style={{width: datar ? width - 30 : Math.min(width - 30, 880)}}>
        {datar ? (
          <><div style={{display: 'flex', alignItems: 'stretch', gap: 24}}>{butir.map((b, i) => <div key={i} style={{flex: 1, display: 'flex'}}>{kotak(b, 4 + i * jeda, false)}</div>)}</div>{panah(4 + butir.length * jeda - 6)}</>
        ) : butir.map((b, i) => <React.Fragment key={i}>{kotak(b, 4 + i * jeda, false)}{panah(4 + i * jeda + 6)}</React.Fragment>)}
        {kotak(a.kesimpulan, 4 + butir.length * jeda, true)}
      </div>
    </Bingkai>
  );
};

const ADEGAN: Record<string, React.FC<P>> = {papan: Papan, berkas: Berkas, sorot: Sorot, jejak: Jejak, telegram: Telegram, kasus: Kasus, tersangka: Tersangka, tebak: Tebak, deduksi: Deduksi};
export const DETEKTIF: Record<string, React.FC<P>> = Object.fromEntries(Object.entries(ADEGAN).map(([nama, C]) => [nama, (x: P) => <Tokoh.Provider value={x.a}><C {...x} /></Tokoh.Provider>]));
