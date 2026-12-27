// Bahasa kamera: gerak termotivasi per jenis adegan, halus, deterministik (hanya bergantung pada frame).
// Amplitudo sengaja kecil agar lembar bukti tidak terpotong dan nyaman ditonton.
import {Easing, interpolate} from 'remotion';

export const KAMERA = ['dorong', 'tarik', 'geser', 'turun', 'orbit', 'fokus', 'diam'];
const AUTO: Record<string, string> = {
  pembuka: 'dorong', penutup: 'tarik', banding: 'geser', timbangan: 'geser', lini: 'turun', tangga: 'turun', jejak: 'turun',
  peta: 'turun', dokumen: 'dorong', jam: 'fokus', sorot: 'fokus', deduksi: 'dorong', papan: 'orbit', jaringan: 'orbit', tersangka: 'geser',
};

export const kamera = (a: any, i: number, f: number, dur: number, u: number) => {
  const mode: string = KAMERA.includes(a.kamera) ? a.kamera : AUTO[a.jenis] ?? (i % 2 ? 'orbit' : 'dorong');
  if (mode === 'diam') return 'none';
  const q = interpolate(f, [0, Math.max(1, dur)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  const arah = i % 2 ? -1 : 1;
  let x = 0, y = 0, s = 1, ry = 0, rx = 0;
  if (mode === 'dorong') s = 1 + 0.04 * q;
  else if (mode === 'tarik') s = 1.045 - 0.045 * q;
  else if (mode === 'geser') { s = 1.015; x = arah * (14 - 28 * q) * u; }
  else if (mode === 'turun') { s = 1.015; y = (16 - 32 * q) * u; rx = 1.6 - 3.2 * q; }
  else if (mode === 'orbit') { s = 1.01; ry = arah * (-2.4 + 4.8 * q); x = arah * (-6 + 12 * q) * u; }
  else if (mode === 'fokus') s = 1 + 0.05 * interpolate(f, [dur * 0.45, dur * 0.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return `translate(${x}px, ${y}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
};
