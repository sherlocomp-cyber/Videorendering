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

export const CUSTOM: Record<string, React.FC<{a: any; t: any}>> = {
  alur: (p) => <Penjelas {...p} />,
  bedah: (p) => <Penjelas {...p} bedah />,
};
