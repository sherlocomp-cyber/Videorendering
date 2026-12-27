// Bukti 3D: jam (kontradiksi waktu kesaksian vs bukti) dan peta (rute penyelidikan miring berperspektif).
// Semua digambar kode; cahaya datang dari kiri atas; gerak hanya bergantung pada frame.
import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Tema} from './tema';
import {useRuang} from './tata';
import {Dokumen} from './dokumen';

type P = {a: any; t: Tema; dur: number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const HIJAU = '#1f5c4d';

export const menit = (j: string) => { const m = /^(\d{1,2})[:.](\d{2})$/.exec(j ?? ''); return m ? Number(m[1]) * 60 + Number(m[2]) : NaN; };
const lamanya = (m: number) => [Math.floor(m / 60) ? `${Math.floor(m / 60)} jam` : '', m % 60 ? `${m % 60} menit` : ''].filter(Boolean).join(' ');
const titik = (r: number, derajat: number) => `${(r * Math.sin((derajat * Math.PI) / 180)).toFixed(1)} ${(-r * Math.cos((derajat * Math.PI) / 180)).toFixed(1)}`;

const Jam: React.FC<P> = ({a, t, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = useRuang();
  const lebar = r.w > r.h * 1.15;
  const d = Math.min(lebar ? r.w * 0.42 : r.w * 0.62, lebar ? r.h * 0.74 : r.h * 0.46, 520);
  const m1 = menit(a.saksi.jam), m2 = menit(a.bukti.jam);
  const beda = (m2 - m1 + 1440) % 1440;
  const gerak = (dari: number, ke: number) => interpolate(f, [dur * dari, dur * ke], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const g1 = gerak(0.04, 0.24), g2 = gerak(0.36, 0.6);
  const kini = (m1 - 90) + 90 * g1 + beda * g2;
  const sudutJam = (kini / 2) % 360, sudutMenit = (kini * 6) % 360;
  // baji merah: selisih pada jarum jam, atau pada jarum menit bila kurang dari satu jam
  const k = beda < 60 ? 6 : 0.5;
  const awal = (m1 * k) % 360, luas = Math.min(359, beda * k * g2);
  const datang = spring({frame: f, fps, config: {damping: 15, mass: 0.8}});
  const kartu = (isi: {jam: string; label: string}, warna: string, mulai: number) => {
    const s = spring({frame: f - Math.round(dur * mulai), fps, config: {damping: 14, mass: 0.6}});
    return (
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, width: '100%', boxSizing: 'border-box', background: '#fbfaf5', border: '3px solid rgba(28,23,18,.75)', borderLeft: `18px solid ${warna}`,
        boxShadow: '8px 10px 0 rgba(28,23,18,.18)', padding: '14px 26px', opacity: Math.min(1, s), translate: `${(1 - s) * 60}px 0px`}}>
        <span dir="auto" style={{fontSize: 42, fontWeight: 700, textAlign: 'left'}}>{isi.label}</span>
        <span style={{fontFamily: t.judul, fontSize: 60, fontWeight: 800, color: warna}}>{isi.jam}</span>
      </div>
    );
  };
  const s3 = interpolate(f, [dur * 0.64, dur * 0.64 + 8], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  return (
    <>
      <div style={{fontFamily: t.judul, fontSize: 72, fontWeight: 800, marginBottom: 24}}>{a.teks}</div>
      <div style={{display: 'flex', flexDirection: lebar ? 'row' : 'column', alignItems: 'center', gap: 34, width: '100%'}}>
        <svg width={d} height={d} viewBox="-120 -120 240 240" style={{flex: 'none', overflow: 'visible', transform: `perspective(1200px) rotateX(${8 + 30 * (1 - datang)}deg) rotateY(${-10 + 4 * (f / dur)}deg)`}}>
          <defs>
            <linearGradient id="kuningan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0bd" /><stop offset=".35" stopColor="#c99a3b" /><stop offset=".7" stopColor="#8d6420" /><stop offset="1" stopColor="#d9b465" /></linearGradient>
            <radialGradient id="muka" cx=".36" cy=".3" r=".9"><stop offset="0" stopColor="#fffdf4" /><stop offset="1" stopColor="#e6d6ae" /></radialGradient>
          </defs>
          <ellipse cx={9} cy={16} rx={116} ry={114} fill="rgba(45,28,8,.28)" />
          {/* tebal badan jam */}
          {[9, 7, 5, 3].map((y) => <circle key={y} cx={0} cy={y} r={112} fill="#6d4a15" />)}
          <circle r={112} fill="url(#kuningan)" />
          <circle r={99} fill="#5d3f10" />
          <circle r={96} fill="url(#muka)" />
          {luas > 0 ? <path d={`M0 0L${titik(88, awal)}A88 88 0 ${luas > 180 ? 1 : 0} 1 ${titik(88, awal + luas)}Z`} fill={t.aksen} opacity={0.26} /> : null}
          {Array.from({length: 60}, (_, i) => <path key={i} d={`M${titik(i % 5 ? 90 : 85, i * 6)}L${titik(94, i * 6)}`} stroke="#3b3123" strokeWidth={i % 5 ? 0.8 : 2.4} />)}
          {[12, 3, 6, 9].map((n) => { const [x, y] = titik(70, n * 30).split(' '); return <text key={n} x={x} y={Number(y) + 6} textAnchor="middle" fontFamily={t.judul} fontSize={19} fontWeight={800} fill="#1c1712">{n}</text>; })}
          <g transform="translate(2 4)" stroke="rgba(45,28,8,.25)" strokeLinecap="round"><path d={`M0 0L${titik(52, sudutJam)}`} strokeWidth={7} /><path d={`M0 0L${titik(78, sudutMenit)}`} strokeWidth={4} /></g>
          <path d={`M0 0L${titik(52, sudutJam)}`} stroke="#1c1712" strokeWidth={7} strokeLinecap="round" />
          <path d={`M0 0L${titik(78, sudutMenit)}`} stroke={g2 > 0 ? t.aksen : '#1c1712'} strokeWidth={4} strokeLinecap="round" />
          <circle r={7} fill="url(#kuningan)" stroke="#5d3f10" strokeWidth={1.5} />
          {/* pantulan kaca */}
          <path d={`M${titik(84, -78)}A84 84 0 0 1 ${titik(84, -8)}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
        </svg>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, width: '100%'}}>
          {kartu(a.saksi, HIJAU, 0.2)}
          {kartu(a.bukti, t.aksen, 0.56)}
          <div style={{fontFamily: t.judul, whiteSpace: 'nowrap', fontSize: lebar && r.w < 800 ? 38 : 52, fontWeight: 800, color: '#fbfaf5', background: t.aksen, padding: '10px 30px', opacity: s3, scale: String(1.6 - 0.6 * s3), rotate: '-2deg', boxShadow: '6px 8px 0 rgba(28,23,18,.25)'}}>Selisih {lamanya(beda)}</div>
        </div>
      </div>
    </>
  );
};

// posisi bawaan titik (0..1); selang-seling agar label tidak bertabrakan
const LETAK = [[0.2, 0.86], [0.74, 0.64], [0.26, 0.4], [0.72, 0.18]];

const Peta: React.FC<P> = ({a, t, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = useRuang();
  const W = r.w, H = Math.min(r.h - 190, r.w * 1.05);
  const n: number = a.titik.length;
  // perspektif: makin jauh (v kecil) makin sempit
  const pr = (x: number, v: number): [number, number] => [W / 2 + (x - 0.5) * W * (0.7 + 0.28 * v), H * (0.1 + 0.84 * v)];
  const garis = (pts: number[][]) => pts.map(([x, v], i) => `${i ? 'L' : 'M'}${pr(x, v).map((z) => z.toFixed(0)).join(' ')}`).join('');
  const pos: number[][] = a.titik.map((q: any, i: number) => [q.x ?? LETAK[i][0], q.y ?? LETAK[i][1]]);
  const jalan = interpolate(f, [dur * 0.12, dur * 0.68], [0, n - 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const tepi = garis([[0, 0], [1, 0], [1, 1], [0, 1]]) + 'Z';
  return (
    <>
      <div style={{fontFamily: t.judul, fontSize: 72, fontWeight: 800, marginBottom: 18}}>{a.teks}</div>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{overflow: 'visible'}}>
        <path d={tepi} fill="rgba(45,28,8,.22)" transform="translate(12 30)" />
        <path d={tepi} fill="#8d7446" transform="translate(0 16)" />
        <path d={tepi} fill="#eadcb8" stroke="#fbf6e8" strokeWidth={6} />
        <path d={garis([[0, 0.55], [0.3, 0.6], [0.55, 0.48], [0.8, 0.36], [1, 0.4]])} fill="none" stroke="#8fb0bd" strokeWidth={30} opacity={0.75} />
        {[0.14, 0.3, 0.5, 0.74, 0.93].map((v) => <path key={v} d={garis([[0, v], [1, v - 0.04]])} stroke="#b39a68" strokeWidth={3 + v * 6} fill="none" opacity={0.6} />)}
        {[0.1, 0.36, 0.62, 0.9].map((x) => <path key={x} d={garis([[x, 0], [x + 0.04, 1]])} stroke="#b39a68" strokeWidth={6} fill="none" opacity={0.6} />)}
        {pos.slice(1).map((q, i) => {
          const g = Math.max(0, Math.min(1, jalan - i));
          if (!g) return null;
          const [x0, v0] = pos[i];
          return <path key={i} d={garis([[x0, v0], [x0 + (q[0] - x0) * g, v0 + (q[1] - v0) * g]])} fill="none" stroke={t.aksen} strokeWidth={9} strokeDasharray="22 14" strokeLinecap="round" />;
        })}
        {pos.map(([x, v], i) => {
          const tiba = i === 0 ? dur * 0.08 : dur * 0.12 + (dur * 0.56 * i) / (n - 1);
          const s = spring({frame: f - Math.round(tiba), fps, config: {damping: 11, mass: 0.6}});
          if (s <= 0.01) return null;
          const [px, py] = pr(x, v);
          const label = String(a.titik[i].label);
          const lw = Math.min(W * 0.62, label.length * 24 + 56);
          const lx = Math.max(0, Math.min(W - lw, px - lw / 2));
          const akhir = i === n - 1;
          return (
            <g key={i} opacity={Math.min(1, s * 2)}>
              <ellipse cx={px + 6} cy={py + 4} rx={26 * s} ry={9 * s} fill="rgba(45,28,8,.35)" />
              <g transform={`translate(0 ${-70 * (1 - s)})`}>
                <path d={`M${px} ${py}V${py - 52}`} stroke="#5d3f10" strokeWidth={6} />
                <circle cx={px} cy={py - 64} r={24} fill={akhir ? t.aksen : HIJAU} stroke="#fbf6e8" strokeWidth={4} />
                <circle cx={px - 8} cy={py - 72} r={6} fill="#fff" opacity={0.7} />
                <rect x={lx} y={py - 158} width={lw} height={60} fill="#fbfaf5" stroke="#1c1712" strokeWidth={3} />
                <text x={lx + lw / 2} y={py - 115} textAnchor="middle" direction="auto" fontFamily={t.isi} fontSize={40} fontWeight={800} fill="#1c1712">{label}</text>
              </g>
            </g>
          );
        })}
      </svg>
      <div style={{fontSize: 40, fontWeight: 600, marginTop: 26, opacity: 0.75}}>Denah ilustrasi</div>
    </>
  );
};

export const BUKTI3D: Record<string, React.FC<P>> = {jam: Jam, peta: Peta, dokumen: Dokumen};
