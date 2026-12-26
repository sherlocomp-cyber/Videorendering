// Tokoh utama "sherlocomp": gambar pensil asli dari logo, dihidupkan.
// Tergambar seperti sketsa -> garis bergetar halus -> bernapas -> lensa berkilau dan menampakkan sidik jari.
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ART} from './sherlocompArt';

const W = 880, H = 905, LX = 193, LY = 428, LR = 80;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// gambarnya satu, jadi pose dibedakan lewat gerak badan dan tanda di atas kepala
const TANDA: Record<string, string> = {pikir: '?', kaget: '!', senang: '✓'};

export const Sherlocomp: React.FC<{tinggi: number; cermin?: boolean; diam?: boolean; pose?: string | string[]}> = ({tinggi, cermin, diam, pose}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const daftar = Array.isArray(pose) ? pose : [pose ?? 'diam'];
  const bagi = Math.max(1, Math.floor(durationInFrames / daftar.length));
  const ke = diam ? 0 : Math.min(daftar.length - 1, Math.floor(frame / bagi));
  const nama = daftar[ke];
  const aksi = diam ? 1 : spring({frame: frame - ke * bagi - (ke ? 0 : Math.round(fps * 0.7)), fps, config: {damping: 9, mass: 0.6}});
  const condong = (nama === 'tunjuk' || nama === 'periksa' || nama === 'jongkok' ? -3 : nama === 'kaget' ? 3.5 : 0) * aksi;
  const lompat = nama === 'kaget' || nama === 'senang' ? Math.sin(Math.min(1, aksi) * Math.PI) * 0.035 : 0;
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const f = diam ? 0 : frame;
  const gambar = diam ? 1 : interpolate(f, [0, fps * 0.9], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const napas = diam ? 0 : Math.sin(f / 19);
  const kilau = diam ? 0.35 : ((f / fps) % 2.6) / 0.7;
  const jejak = diam ? 0 : interpolate(f, [fps * 1.2, fps * 2], [0, 1], clamp);
  const h = tinggi, w = h * W / H;
  return (
    <div style={{width: w, height: h, scale: `${cermin ? -1 : 1} 1`, translate: `0px ${(napas * 0.004 - lompat) * h}px`, rotate: `${(diam ? 0 : Math.sin(f / 41) * 0.5) + condong * (cermin ? -1 : 1)}deg`, transformOrigin: '50% 100%'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{overflow: 'visible'}}>
        <defs>
          {/* garis pensil "mendidih": bergeser halus tiap 4 frame seperti animasi gambar tangan */}
          <filter id={`didih${id}`} x="-3%" y="-3%" width="106%" height="106%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={Math.floor(f / 4) % 3} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={diam ? 0 : 3} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          {/* sapuan arsiran diagonal yang membuka gambar */}
          <mask id={`arsir${id}`} maskUnits="userSpaceOnUse" x="-50" y="-50" width={W + 100} height={H + 100}>
            {Array.from({length: 16}, (_, i) => {
              const q = Math.max(0, Math.min(1, gambar * 2.2 - i * 0.075));
              const x = -300 + i * 100;
              return q ? <line key={i} x1={x + 420} y1={-60} x2={x + 420 - 640 * q} y2={-60 + 1060 * q} stroke="#fff" strokeWidth={130} strokeLinecap="round" /> : null;
            })}
            {gambar >= 1 ? <rect x={-50} y={-50} width={W + 100} height={H + 100} fill="#fff" /> : null}
          </mask>
          <clipPath id={`lensa${id}`}><circle cx={LX} cy={LY} r={LR} /></clipPath>
        </defs>
        <g mask={`url(#arsir${id})`}>
          <image href={ART} width={W} height={H} filter={`url(#didih${id})`} />
          {/* gagang dan cincin kuningan, seperti kaca pembesar di video opening */}
          <circle cx={LX} cy={LY} r={LR + 9} fill="none" stroke="#c49a3c" strokeWidth={17} style={{mixBlendMode: 'multiply'}} opacity={0.9} />
          <circle cx={LX} cy={LY} r={LR + 9} fill="none" stroke="#fff3c9" strokeWidth={3} opacity={0.6} strokeDasharray="90 480" strokeDashoffset={150} />
          <g clipPath={`url(#lensa${id})`}>
            <g transform={`translate(${LX - 8} ${LY + 6})`} fill="none" stroke="#2a2723" strokeWidth={3.5} strokeLinecap="round" opacity={0.42 * jejak}>
              {[10, 20, 30, 40, 50].map((r, i) => <ellipse key={r} rx={r * 0.78} ry={r} pathLength={1} strokeDasharray="0.62 0.08 0.24 0.06" strokeDashoffset={i * 0.23 + (diam ? 0 : f / 260 * (i % 2 ? 1 : -1))} />)}
            </g>
            {kilau < 1 ? <rect x={LX - 190 + kilau * 300} y={LY - 130} width={34} height={260} fill="#fff" opacity={0.75} transform={`rotate(28 ${LX} ${LY})`} /> : null}
          </g>
        </g>
        {TANDA[nama] ? (
          <g transform={`translate(95 150) scale(${cermin ? -aksi : aksi} ${aksi}) rotate(${Math.sin(f / 9) * 7})`}>
            <text textAnchor="middle" y={50} fontFamily='"Playfair Display", serif' fontWeight={800} fontSize={210} fill={nama === 'kaget' ? '#8e1b12' : '#45413b'} stroke="#f0ede6" strokeWidth={14} paintOrder="stroke">{TANDA[nama]}</text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};
