// Adegan khusus per proyek. Daftarkan di sini, lalu pakai {"jenis":"custom","nama":"..."}.
// Animasi hanya dari useCurrentFrame(); CSS transition/animation tidak ikut terender.
// Bawaan: `alur` (proses berurutan) dan `bedah` (bagian-bagian diperiksa kaca pembesar).
// Isian: {teks, butir:[2-4], ilustrasi?} - lihat references/penjelasan.md.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Ilustrasi} from './ilustrasi';

const Penjelas: React.FC<{a: any; t: any; bedah?: boolean}> = ({a, t, bedah}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const butir: string[] = (a.butir ?? []).slice(0, 4);
  const total = (a.durasi ?? 5) * fps;
  const jeda = (total * 0.7) / Math.max(butir.length, 1);
  const muncul = (i: number) => interpolate(f, [8 + i * jeda, 20 + i * jeda], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const aktif = Math.max(0, Math.min(butir.length - 1, Math.floor((f - 8) / jeda)));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 70 * u, gap: 28 * u}}>
      <div style={{fontFamily: t.judul, fontSize: 68 * u, color: t.teks, textAlign: 'center'}}>{a.teks}</div>
      {a.ilustrasi ? <Ilustrasi nama={a.ilustrasi} ukuran={(height > width ? 320 : 180) * u} warna={t.teks} /> : null}
      {butir.map((b, i) => (
        <React.Fragment key={i}>
          {i > 0 && !bedah ? <div style={{width: 6 * u, height: 46 * u * muncul(i), background: t.aksen}} /> : null}
          <div style={{display: 'flex', alignItems: 'center', gap: 24 * u, width: '90%', opacity: muncul(i),
            translate: `${(1 - muncul(i)) * -60 * u}px 0`, padding: 24 * u,
            border: `${(bedah && i === aktif ? 8 : 3) * u}px solid ${bedah && i === aktif ? t.aksen : t.teks}`}}>
            {bedah && i === aktif ? <Ilustrasi nama="kaca" ukuran={80 * u} warna={t.aksen} /> : (
              <div style={{width: 80 * u, textAlign: 'center', fontFamily: t.judul, fontSize: 52 * u, color: t.aksen}}>{i + 1}</div>
            )}
            <div style={{flex: 1, fontFamily: t.isi, fontSize: 46 * u, color: t.teks}}>{b}</div>
          </div>
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};


// ---- Mockup ilustrasi: chat WhatsApp dan dialog izin (selalu berlabel ILUSTRASI) ----
const klem = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// alur=true: label jadi baris sendiri rata kanan (tidak menimpa bubble); default: menempel di pojok kartu
const Label: React.FC<{t: any; u: number; alur?: boolean}> = ({t, u, alur}) => {
  const posisi: React.CSSProperties = alur ? {textAlign: 'right'} : {position: 'absolute', top: 6 * u, right: 14 * u};
  return (
    <div style={{...posisi, fontFamily: t.isi, fontSize: 22 * u, letterSpacing: 3 * u, color: t.teks, opacity: 0.55}}>ILUSTRASI</div>
  );
};

// pesan: [{dari, isi?, berkas?, ukuran?, nada?: 'jebakan'|'aman', cap?: string}]
// sorot: indeks pesan yang disorot (cincin merah), sorotBagian: 'ekstensi' | 'pengirim' | 'desak'
const ChatWA: React.FC<{a: any; t: any}> = ({a, t}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const u0 = Math.min(width, height) / 1080;
  const pesan: any[] = a.pesan ?? [];
  const u = u0 * (pesan.length <= 1 ? 1.45 : pesan.length === 2 ? 1.2 : 1.12);
  const total = (a.durasi ?? 6) * fps;
  const capMulai = (a.capDi ?? 2) * fps;
  const hitung = a.hitung ? Math.max(0, Math.ceil((a.hitung * fps - (f - 10)) / fps)) : null;
  const gap = 24 * u0;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: `${150 * u0}px ${60 * u0}px ${300 * u0}px`, gap}}>
      <div style={{fontFamily: t.judul, fontSize: 64 * u0, color: t.teks, textAlign: 'center', lineHeight: 1.15}}>{a.teks}</div>
      <div style={{position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', gap: 22 * u}}>
        <Label t={t} u={u} alur />
        {pesan.map((m, i) => {
          const o = interpolate(f, [6 + i * 10, 20 + i * 10], [0, 1], klem);
          const aktif = a.sorot === i;
          const redup = a.sorot !== undefined && a.sorot !== null && !aktif ? 0.28 : 1;
          const cap = m.cap ? interpolate(f, [capMulai + i * 6, capMulai + i * 6 + 8], [0, 1], klem) : 0;
          const desak = aktif && a.sorotBagian === 'desak';
          return (
            <div key={i} style={{position: 'relative', opacity: o * redup, translate: `0 ${(1 - o) * 40 * u}px`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16 * u, marginBottom: 6 * u}}>
                <div style={{width: 46 * u, height: 46 * u, borderRadius: '50%', background: t.teks, color: t.latar, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: t.isi, fontWeight: 700, fontSize: 24 * u}}>{i + 1}</div>
                <div style={{fontFamily: t.isi, fontSize: 30 * u, color: t.teks, fontWeight: 600,
                  outline: aktif && a.sorotBagian === 'pengirim' ? `${6 * u}px solid ${t.aksen}` : 'none', outlineOffset: 6 * u, padding: `0 ${6 * u}px`}}>{m.dari}</div>
              </div>
              <div style={{background: '#e1f2d8', border: `${3 * u}px solid ${t.teks}`, borderRadius: 26 * u, padding: 26 * u, boxShadow: `${6 * u}px ${6 * u}px 0 rgba(0,0,0,0.18)`}}>
                {m.berkas ? (
                  <div style={{display: 'flex', alignItems: 'center', gap: 20 * u, background: '#fff', borderRadius: 18 * u, padding: 18 * u, marginBottom: m.isi ? 14 * u : 0}}>
                    <div style={{width: 74 * u, height: 74 * u, borderRadius: 14 * u, background: '#3ddc84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: t.isi, fontWeight: 800, fontSize: 24 * u, color: '#0b3d1f'}}>APK</div>
                    <div style={{flex: 1}}>
                      <div style={{fontFamily: t.isi, fontSize: 36 * u, color: '#1d1a16', fontWeight: 700,
                        outline: aktif && a.sorotBagian === 'ekstensi' ? `${7 * u}px solid ${t.aksen}` : 'none', outlineOffset: 5 * u, display: 'inline-block'}}>{m.berkas}</div>
                      <div style={{fontFamily: t.isi, fontSize: 24 * u, color: '#555'}}>{m.ukuran}</div>
                    </div>
                  </div>
                ) : null}
                {m.isi ? (
                  <div style={{fontFamily: t.isi, fontSize: 36 * u, color: '#1d1a16', lineHeight: 1.25,
                    outline: desak ? `${7 * u}px solid ${t.aksen}` : 'none', outlineOffset: 5 * u}}>{m.isi}</div>
                ) : null}
              </div>
              {m.cap ? (
                <div style={{position: 'absolute', right: 10 * u, top: -18 * u, opacity: cap, scale: String(2.4 - 1.4 * cap), rotate: '-9deg',
                  border: `${7 * u}px solid ${m.nada === 'aman' ? '#2f6b2f' : t.aksen}`, color: m.nada === 'aman' ? '#2f6b2f' : t.aksen,
                  fontFamily: t.judul, fontSize: 46 * u, padding: `${4 * u}px ${16 * u}px`, background: 'rgba(240,237,230,0.9)', textAlign: 'center', lineHeight: 1.05}}>{m.cap}</div>
              ) : null}
            </div>
          );
        })}
      </div>
      {hitung !== null ? (
        <div style={{fontFamily: t.judul, fontSize: 150 * u, color: t.aksen, lineHeight: 1, minHeight: 150 * u}}>{hitung > 0 ? hitung : ''}</div>
      ) : null}
    </AbsoluteFill>
  );
};

// dialog sistem Android (ilustrasi): judul, isi, tombol[] dan tombol yang disorot
const DialogHP: React.FC<{a: any; t: any}> = ({a, t}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const u0 = Math.min(width, height) / 1080;
  const u = u0 * 1.3;
  const o = interpolate(f, [6, 22], [0, 1], klem);
  const tombol: string[] = a.tombol ?? [];
  const denyut = 1 + 0.03 * Math.sin(f / 5);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: `${150 * u0}px ${60 * u0}px ${300 * u0}px`, gap: 36 * u0}}>
      <div style={{fontFamily: t.judul, fontSize: 64 * u0, color: t.teks, textAlign: 'center', lineHeight: 1.15}}>{a.teks}</div>
      <div style={{position: 'relative', width: '100%', opacity: o, translate: `0 ${(1 - o) * 50 * u}px`, background: '#fbfbfb', border: `${3 * u}px solid ${t.teks}`, borderRadius: 34 * u, padding: 40 * u, boxShadow: `${8 * u}px ${8 * u}px 0 rgba(0,0,0,0.2)`}}>
        <Label t={t} u={u} />
        <div style={{fontFamily: t.isi, fontSize: 40 * u, fontWeight: 700, color: '#1d1a16', marginBottom: 20 * u}}>{a.judulDialog}</div>
        <div style={{fontFamily: t.isi, fontSize: 36 * u, color: '#333', lineHeight: 1.3, marginBottom: 36 * u,
          outline: a.sorotIsi ? `${7 * u}px solid ${t.aksen}` : 'none', outlineOffset: 6 * u}}>{a.isi}</div>
        <div style={{display: 'flex', justifyContent: 'flex-end', gap: 36 * u}}>
          {tombol.map((b, i) => {
            const s = a.sorotTombol === i;
            return <div key={i} style={{fontFamily: t.isi, fontSize: 36 * u, fontWeight: 700, color: s ? t.aksen : '#2a5db0', padding: `${10 * u}px ${18 * u}px`,
              outline: s ? `${7 * u}px solid ${t.aksen}` : 'none', outlineOffset: 4 * u, scale: s ? String(denyut) : '1'}}>{b}</div>;
          })}
        </div>
      </div>
      {a.catatan ? <div style={{fontFamily: t.isi, fontSize: 40 * u0, color: t.teks, textAlign: 'center', opacity: interpolate(f, [24, 40], [0, 1], klem)}}>{a.catatan}</div> : null}
    </AbsoluteFill>
  );
};

export const CUSTOM: Record<string, React.FC<{a: any; t: any}>> = {
  alur: (p) => <Penjelas {...p} />,
  bedah: (p) => <Penjelas {...p} bedah />,
  chatwa: (p) => <ChatWA {...p} />,
  dialog: (p) => <DialogHP {...p} />,
};
