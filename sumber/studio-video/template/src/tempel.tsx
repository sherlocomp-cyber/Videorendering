// Menempelkan isi adegan (HTML) ke lembar kertas 3D yang sedang disorot kamera.
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import p from './proyek.json';
import {kameraFrame, matrixKertas, slotAdegan} from './meja';
import {ruangAktif} from './ruang';

export const DiKertas = React.createContext(false);

export const Tempel: React.FC<{no: number; opacity: number; children: React.ReactNode}> = ({no, opacity, children}) => {
  const f = useCurrentFrame();
  const {width: W, height: H, fps} = useVideoConfig();
  const ad: any[] = (p as any).adegan;
  const x: any = p;
  const slot = x.sinema !== false && x.gaya !== 'pena' && ruangAktif(ad[no]) ? slotAdegan(ad, no, W, H) : null;
  const m = slot ? matrixKertas(kameraFrame(ad, f + Math.round(ad[no].mulai * fps), fps, W, H), slot, W, H) : null;
  return (
    <DiKertas.Provider value={!!slot}>
      <div style={{position: 'absolute', inset: 0, opacity: slot && !m ? 0 : opacity, ...(m ? {transformOrigin: '0 0', transform: m} : {})}}>{children}</div>
    </DiKertas.Provider>
  );
};
