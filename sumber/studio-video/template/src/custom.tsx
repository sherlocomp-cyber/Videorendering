// Adegan khusus per proyek. Daftarkan di sini, lalu pakai {"jenis":"custom","nama":"..."}.
// Animasi hanya dari useCurrentFrame(); CSS transition/animation tidak ikut terender.
// Bawaan: `alur` (proses berurutan) dan `bedah` (bagian-bagian diperiksa kaca pembesar).
// Isian: {teks, butir:[2-4], ilustrasi?} - lihat references/penjelasan.md.
import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Isi, useRuang} from './tata';
import {Ilustrasi} from './ilustrasi';

const Penjelas: React.FC<{a: any; t: any; bedah?: boolean}> = ({a, t, bedah}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {w, h} = useRuang();
  const u = 1;
  const butir: string[] = (a.butir ?? []).slice(0, 4);
  const total = (a.durasi ?? 5) * fps;
  const jeda = (total * 0.7) / Math.max(butir.length, 1);
  const muncul = (i: number) => interpolate(f, [8 + i * jeda, 20 + i * jeda], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const aktif = Math.max(0, Math.min(butir.length - 1, Math.floor((f - 8) / jeda)));
  return (
    <Isi kotak={{x: 0, y: 0, w, h}} nama={a.id}><div style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: h > 900 ? 24 : 12}}>
      <div style={{fontFamily: t.judul, fontSize: 76 * u, color: t.teks, textAlign: 'center'}}>{a.teks}</div>
      {a.ilustrasi ? <Ilustrasi nama={a.ilustrasi} ukuran={(h > 900 ? 220 : 120)} warna={t.teks} /> : null}
      {butir.map((b, i) => (
        <React.Fragment key={i}>
          {i > 0 && !bedah ? <div style={{width: 6 * u, height: (h > 900 ? 36 : 14) * muncul(i), background: t.aksen}} /> : null}
          <div style={{display: 'flex', alignItems: 'center', gap: 24 * u, width: '100%', boxSizing: 'border-box', opacity: muncul(i),
            translate: `${(1 - muncul(i)) * -60 * u}px 0`, padding: (h > 900 ? 24 : 16) * u,
            border: `${(bedah && i === aktif ? 8 : 3) * u}px solid ${bedah && i === aktif ? t.aksen : t.teks}`}}>
            {bedah && i === aktif ? <Ilustrasi nama="kaca" ukuran={80 * u} warna={t.aksen} /> : (
              <div style={{width: 80 * u, textAlign: 'center', fontFamily: t.judul, fontSize: 52 * u, color: t.aksen}}>{i + 1}</div>
            )}
            <div style={{flex: 1, fontFamily: t.isi, fontSize: 52 * u, fontWeight: 800, color: t.teks}}>{b}</div>
          </div>
        </React.Fragment>
      ))}
    </div></Isi>
  );
};

export const CUSTOM: Record<string, React.FC<{a: any; t: any}>> = {
  alur: (p) => <Penjelas {...p} />,
  bedah: (p) => <Penjelas {...p} bedah />,
};
