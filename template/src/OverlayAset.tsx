import React from 'react';
import {Img, staticFile} from 'remotion';

/** Overlay SVG brand. Asset files are copied by scripts/siapkan.py to public/assets/svg/. */
export const DAFTAR_OVERLAY = [
  'kaca-pembesar','sidik-jari','pin-bukti','berkas','jam-saku','benang-merah','kunci','cap-terpecahkan',
  'smartphone','kamera','wifi','baterai','cloud','perisai','ai-chip','dokumen-scan','cek','peringatan','panah-alur','timeline',
] as const;

type Props = {
  nama: typeof DAFTAR_OVERLAY[number];
  ukuran?: number | string;
  opacity?: number;
  terang?: boolean; // true: ikon dijadikan putih agar terbaca di latar gelap
  style?: React.CSSProperties;
};

export const OverlayAset: React.FC<Props> = ({nama, ukuran = 180, opacity = 1, terang = false, style}) => (
  <Img
    src={staticFile(`assets/svg/${nama}.svg`)}
    style={{width: ukuran, height: ukuran, objectFit: 'contain', opacity, pointerEvents: 'none', filter: terang ? 'brightness(0) invert(0.95)' : undefined, ...style}}
  />
);
