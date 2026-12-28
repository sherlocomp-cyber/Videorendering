// Gerak tokoh dari gambar diam: napas, condong ke arah isi, anggukan saat adegan "berbicara". Halus dan deterministik.
import {Easing, interpolate} from 'remotion';

export const gerakTokoh = (f: number, dur: number, fps: number, kanan: boolean, u: number): {transform: string; transformOrigin: string} => {
  const arah = kanan ? -1 : 1; // isi ada di sisi berlawanan
  const napas = Math.sin((f / fps) * Math.PI * 0.7);
  const condong = interpolate(f, [dur * 0.3, dur * 0.42, dur * 0.7, dur * 0.82], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const angguk = interpolate(f, [fps * 0.8, fps * 1.0, fps * 1.25], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  return {
    transformOrigin: '50% 100%',
    transform: `translate(${arah * 16 * condong * u}px, ${9 * angguk * u}px) rotate(${arah * (1.6 * condong + 0.35 * napas)}deg) scale(${1 - 0.003 * napas}, ${1 + 0.007 * napas})`,
  };
};
