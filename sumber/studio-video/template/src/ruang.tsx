// Satu ruang detektif 3D (Three.js) dan satu kamera: pintu -> meja -> papan kasus -> jendela London.
// Semua benda punya posisi tetap; hanya kamera yang bergerak (hitungan kamera dan lembar kasus di meja.ts). Tekstur digambar kode, boleh ditimpa gambar Google Flow
// (public/ruang/T*.webp, K01-london.webp; daftarnya di src/ruang.json yang ditulis siapkan.py).
import React, {useEffect, useMemo, useState} from 'react';
import * as THREE from 'three';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, continueRender, delayRender, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import daftar from './ruang.json';
import p from './proyek.json';
import {Stasiun} from './pilihVisual';
import {basis, daftarSlot, fov, kameraFrame, Pose, Slot, slotAdegan, V} from './meja';
import {lembarKertas} from './lembarKertas';
import {panggang} from './cahaya';
import {Atmosfer} from './efek';

export const ruangAktif = (a: any) => !a?.latar && !(p as any).latar && (p as any).ruang !== false;

// ---------- tekstur ----------
const kanvas = (w: number, h: number, gambar: (g: CanvasRenderingContext2D, r: (k: number) => number) => void, nama: string, ulang: [number, number] = [1, 1]) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  gambar(c.getContext('2d')!, (k) => random(`${nama}${k}`));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...ulang); t.anisotropy = 8;
  return t;
};
const serat = (dasar: string, garis: string, papan: number) => (g: CanvasRenderingContext2D, r: (k: number) => number) => {
  g.fillStyle = dasar; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 260; k++) { const y = r(k) * 512, x = r(k + 900) * 512; g.strokeStyle = garis; g.globalAlpha = 0.08 + r(k + 300) * 0.22; g.lineWidth = 1 + r(k + 600) * 3;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 60, y + 6, x + 120, y - 6, x + 190, y + 2); g.stroke(); }
  g.globalAlpha = 0.55; g.fillStyle = '#2f1d0c';
  for (let k = 0; k < papan; k++) g.fillRect(0, (k * 512) / papan, 512, 3);
  // variasi noise prosedural: noda pernis lebar dan pori kayu halus
  for (let k = 0; k < 40; k++) { const x = r(k + 1500) * 512, y = r(k + 1600) * 512, j = 30 + r(k + 1700) * 80; const m = g.createRadialGradient(x, y, 0, x, y, j); const w = k % 2 ? '255,214,150' : '35,18,4'; m.addColorStop(0, `rgba(${w},.16)`); m.addColorStop(1, `rgba(${w},0)`); g.globalAlpha = 1; g.fillStyle = m; g.fillRect(x - j, y - j, j * 2, j * 2); }
  g.fillStyle = '#2f1d0c'; for (let k = 0; k < 1400; k++) { g.globalAlpha = 0.25; g.fillRect(r(k + 2000) * 512, r(k + 3600) * 512, 1 + r(k + 5200) * 5, 1); }
};
const bintik = (dasar: string, a: string, b: string) => (g: CanvasRenderingContext2D, r: (k: number) => number) => {
  g.fillStyle = dasar; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 2600; k++) { g.fillStyle = k % 2 ? a : b; g.globalAlpha = 0.35; g.beginPath(); g.arc(r(k) * 512, r(k + 3000) * 512, 1 + r(k + 6000) * 4, 0, 7); g.fill(); }
};
const garisDinding = (g: CanvasRenderingContext2D) => {
  g.fillStyle = '#d3b079'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#c59f66'; g.fillRect(0, 0, 90, 256);
  g.fillStyle = '#c99a3b'; g.globalAlpha = 0.7; g.fillRect(96, 0, 4, 256); g.fillRect(246, 0, 4, 256);
  for (let y = 32; y < 256; y += 64) { g.beginPath(); g.moveTo(172, y - 13); g.lineTo(182, y); g.lineTo(172, y + 13); g.lineTo(162, y); g.fill(); }
};
const kertas = (jenis: number) => (g: CanvasRenderingContext2D, r: (k: number) => number) => {
  g.fillStyle = '#f7f0df'; g.fillRect(0, 0, 256, 256);
  if (jenis === 0) { g.fillStyle = '#b08d5c'; g.fillRect(20, 20, 216, 170); g.fillStyle = '#4a321a'; g.beginPath(); g.arc(128, 90, 36, 0, 7); g.fill(); g.beginPath(); g.ellipse(128, 190, 70, 60, 0, Math.PI, 0); g.fill(); }
  else if (jenis === 1) { g.strokeStyle = '#8a6a42'; g.lineWidth = 3; for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(r(k) * 256, r(k + 20) * 256); g.lineTo(r(k + 40) * 256, r(k + 60) * 256); g.stroke(); } g.strokeStyle = '#a81f17'; g.lineWidth = 6; g.beginPath(); g.arc(150, 120, 30, 0, 7); g.stroke(); }
  else { g.fillStyle = '#5b3a1c'; g.globalAlpha = 0.55; for (let k = 0; k < 9; k++) g.fillRect(24, 34 + k * 23, 120 + r(k) * 90, 7); }
};
const langit = (g: CanvasRenderingContext2D) => {
  const w = g.createLinearGradient(0, 0, 0, 512);
  w.addColorStop(0, '#c9a066'); w.addColorStop(0.45, '#efd49a'); w.addColorStop(0.62, '#fff0c4'); w.addColorStop(1, '#d8ba82');
  g.fillStyle = w; g.fillRect(0, 0, 512, 512);
  const m = g.createRadialGradient(300, 265, 4, 300, 265, 130); m.addColorStop(0, '#fffbe8'); m.addColorStop(0.2, '#ffe9a8'); m.addColorStop(1, 'rgba(255,233,168,0)');
  g.fillStyle = m; g.fillRect(0, 0, 512, 512);
};
const bayang = (g: CanvasRenderingContext2D) => {
  const m = g.createRadialGradient(64, 64, 4, 64, 64, 64); m.addColorStop(0, 'rgba(42,24,4,.6)'); m.addColorStop(1, 'rgba(42,24,4,0)');
  g.fillStyle = m; g.fillRect(0, 0, 128, 128);
};

const NAMA_FOTO = ['T01-kayu', 'T02-dinding', 'T03-gabus', 'T04-kulit', 'K01-london'];
// benda foto (public/foto/p-*.webp) dipakai sebagai bukti di papan dan barang di meja
const BENDA = ['p-peta', 'p-sidik', 'p-rahasia', 'p-kaca', 'p-pipa', 'p-catatan', 'p-kamera'];
const useBenda = () => {
  const [b, setB] = useState<Record<string, THREE.Texture> | null>(null);
  const [tunggu] = useState(() => delayRender('benda ruang'));
  useEffect(() => {
    const l = new THREE.TextureLoader();
    Promise.all(BENDA.map((n) => l.loadAsync(staticFile(`foto/${n}.webp`)))).then((ts) => {
      ts.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });
      setB(Object.fromEntries(ts.map((t, k) => [BENDA[k], t])));
      continueRender(tunggu);
    });
  }, []);
  return b;
};
// gambar benda rebah/menempel, proporsi asli, tepi tembus pandang
const Potongan: React.FC<{map: THREE.Texture; l: number; pos: V; r?: V}> = ({map, l, pos, r}) => {
  const g = map.image as {width: number; height: number}, k = l / Math.max(g.width, g.height);
  return <mesh position={pos} rotation={r}><planeGeometry args={[g.width * k, g.height * k]} /><meshBasicMaterial map={map} transparent alphaTest={0.05} /></mesh>;
};

const useFoto = () => {
  const ada = NAMA_FOTO.filter((n) => (daftar.ada as string[]).includes(n));
  const [foto, setFoto] = useState<Record<string, THREE.Texture> | null>(ada.length ? null : {});
  const [tunggu] = useState(() => (ada.length ? delayRender('tekstur ruang') : null));
  useEffect(() => {
    if (tunggu === null) return;
    const l = new THREE.TextureLoader();
    Promise.all(ada.map((n) => l.loadAsync(staticFile(`ruang/${n}.webp`)))).then((ts) => {
      ts.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; });
      setFoto(Object.fromEntries(ts.map((t, k) => [ada[k], t])));
      continueRender(tunggu);
    });
  }, []);
  return foto;
};

// ---------- bentuk dasar ----------
// material tanpa PBR: cahayanya sudah dipanggang (cahaya.ts)
const Bahan: React.FC<{color?: string; map?: THREE.Texture | null; emisi?: string; logam?: number; side?: THREE.Side}> = ({color = '#ffffff', map, emisi, logam, side = THREE.FrontSide}) => (
  <meshBasicMaterial color={color} map={map ?? null} side={side} onBeforeCompile={panggang(emisi, logam)} />
);
const Kotak: React.FC<{s: V; pos: V; w?: string; map?: THREE.Texture; r?: V; k?: number; m?: number; nyala?: string}> = ({s, pos, w = '#ffffff', map, r, m = 0, nyala}) => (
  <mesh position={pos} rotation={r}><boxGeometry args={s} /><Bahan color={w} map={map} logam={m} emisi={nyala} /></mesh>
);
const Tabung: React.FC<{a: [number, number, number, number?]; pos: V; w: string; r?: V; m?: number; k?: number; nyala?: string; buka?: boolean}> = ({a, pos, w, r, m = 0, nyala, buka}) => (
  <mesh position={pos} rotation={r}><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28, 1, !!buka]} /><Bahan color={w} logam={m} emisi={nyala} side={buka ? THREE.DoubleSide : THREE.FrontSide} /></mesh>
);
const Datar: React.FC<{s: [number, number]; pos: V; map?: THREE.Texture; w?: string; r?: V; o?: number}> = ({s, pos, map, w = '#ffffff', r, o}) => (
  <mesh position={pos} rotation={r}><planeGeometry args={s} /><meshBasicMaterial map={map ?? null} color={w} transparent={o !== undefined || !!map} opacity={o ?? 1} depthWrite={o === undefined} /></mesh>
);
const EMAS = '#c99a3b', WALNUT = '#5b3a1c', KARAMEL = '#a77c45', MERAH = '#a81f17', KREM = '#f7f0df', TINTA = '#1c1a17';

// ---------- jendela ----------
const JX = 0.75, JL = 1.1, JB = 0.95, JT = 3.0;  // pusat x, setengah lebar, bawah, awal lengkung
const lengkung = (path: THREE.Path, l: number, b: number, t: number) => {
  path.moveTo(JX - l, b); path.lineTo(JX + l, b); path.lineTo(JX + l, t); path.absarc(JX, t, l, 0, Math.PI, false); path.lineTo(JX - l, b);
};
const bentukDinding = () => {
  const s = new THREE.Shape(); s.moveTo(-3.6, 0); s.lineTo(4.2, 0); s.lineTo(4.2, 5.2); s.lineTo(-3.6, 5.2); s.lineTo(-3.6, 0);
  const h = new THREE.Path(); lengkung(h, JL, JB, JT); s.holes.push(h); return s;
};
const bentukKusen = () => {
  const s = new THREE.Shape(); lengkung(s, JL + 0.14, JB - 0.14, JT);
  const h = new THREE.Path(); lengkung(h, JL, JB, JT); s.holes.push(h); return s;
};
const uvDunia = (g: THREE.ShapeGeometry) => { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 0.9, uv.getY(i) / 0.9); return g; };

const Kota: React.FC<{foto?: THREE.Texture; T: any}> = ({foto, T}) => {
  const lapis = useMemo(() => [[-6.2, '#6d4a2a', 1.35, 0.55], [-8.4, '#97714a', 1.9, 0.7], [-11, '#bd9b6c', 2.4, 0.9]].map(([z, w, tinggi, lebar], n) => {
    const s = new THREE.Shape(); let x = -8, k = 0; s.moveTo(x, -3);
    while (x < 9) { const l = (lebar as number) * (0.6 + random(`l${n}${k}`)), y = -0.4 + random(`t${n}${k}`) * (tinggi as number) + n * 0.35;
      s.lineTo(x, y); if (random(`a${n}${k}`) > 0.5) s.lineTo(x + l / 2, y + l * 0.45); else { s.lineTo(x + l * 0.2, y); s.lineTo(x + l * 0.2, y + 0.22); s.lineTo(x + l * 0.34, y + 0.22); s.lineTo(x + l * 0.34, y); }
      s.lineTo(x + l, y); x += l; k++; }
    s.lineTo(x, -3); return {z: z as number, w: w as string, g: new THREE.ShapeGeometry(s)};
  }), []);
  if (foto) return <Datar s={[11.5, 11.5 * ((foto.image as any).height / (foto.image as any).width)]} pos={[JX, 2.2, -9]} map={foto} />;
  return (
    <group>
      <Datar s={[34, 20]} pos={[JX, 3, -14]} map={T.langit} />
      {lapis.map((l, n) => <mesh key={n} geometry={l.g} position={[0, 0.4, l.z]}><meshBasicMaterial color={l.w} /></mesh>)}
      {/* menara jam */}
      <group position={[JX - 0.75, 0, -8.2]}>
        <Datar s={[0.55, 4.6]} pos={[0, 1.1, 0]} w="#7a5533" />
        <mesh position={[0, 3.95, 0]}><coneGeometry args={[0.46, 1.1, 4]} /><meshBasicMaterial color="#6d4a2a" /></mesh>
        <mesh position={[0, 2.9, 0.02]}><circleGeometry args={[0.2, 28]} /><meshBasicMaterial color="#ffe9a8" /></mesh>
        <Datar s={[0.025, 0.15]} pos={[0, 2.96, 0.04]} w={TINTA} /><Datar s={[0.11, 0.025]} pos={[0.045, 2.9, 0.04]} w={TINTA} />
      </group>
    </group>
  );
};

// ---------- isi ruangan ----------
const Ruangan: React.FC<{benda: Record<string, THREE.Texture>; foto: Record<string, THREE.Texture>; lembar: {slot: Slot; isi: any; no: number}[]}> = ({benda, foto, lembar}) => {
  const T = useMemo(() => ({
    lantai: kanvas(512, 512, serat('#7a5130', '#2f1d0c', 6), 'lantai', [3, 3]),
    kayu: kanvas(512, 512, serat('#6b4421', '#2f1d0c', 0), 'kayu'),
    dinding: kanvas(256, 256, garisDinding, 'dinding'),
    gabus: kanvas(512, 512, bintik('#b9864f', '#7a4f28', '#e0b77d'), 'gabus'),
    kulit: kanvas(512, 512, bintik('#6e3f22', '#4a2712', '#8a5530'), 'kulit'),
    k: [0, 1, 2].map((j) => kanvas(256, 256, kertas(j), `kertas${j}`)),
    langit: kanvas(512, 512, langit, 'langit'), bayang: kanvas(128, 128, bayang, 'bayang'),
  }), []);
  const kayu = foto['T01-kayu'] ?? T.kayu;
  const dinding = foto['T02-dinding'] ?? T.dinding;
  // dinding samping: ubin berukuran sama dengan dinding belakang (0,9 satuan), bukan satu gambar raksasa
  const gSamping = useMemo(() => { const g = new THREE.PlaneGeometry(8, 5.2); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (8 / 0.9), uv.getY(i) * (5.2 / 0.9)); return g; }, []);
  const [gBelakang, gKusen] = useMemo(() => [uvDunia(new THREE.ShapeGeometry(bentukDinding(), 40)), new THREE.ExtrudeGeometry(bentukKusen(), {depth: 0.16, bevelEnabled: false, curveSegments: 40})], []);
  // foto bukti kecil di tepi atas dan bawah papan; tengahnya untuk tiga lembar kasus
  const kartu = [[-0.82, 0.8, 0], [-0.2, 0.83, 1], [0.45, 0.79, 2], [0.95, 0.82, 0], [-0.9, -0.8, 1], [0.3, -0.83, 0], [0.9, -0.78, 2]];
  const BUKTI_PAPAN = ['p-peta', 'p-sidik', 'p-rahasia', 'p-kamera'];
  const benang = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [6, 3]];
  return (
    <group>
      <Datar s={[9, 11]} pos={[0.3, 0, 1]} r={[-Math.PI / 2, 0, 0]} map={T.lantai} />
      <Datar s={[3.6, 3]} pos={[0, 0.005, 0.5]} r={[-Math.PI / 2, 0, 0]} w="#7d2a1c" />
      <Datar s={[3.2, 2.6]} pos={[0, 0.008, 0.5]} r={[-Math.PI / 2, 0, 0]} w="#8f3a25" />
      {/* dinding belakang berlubang jendela */}
      <mesh geometry={gBelakang} position={[0, 0, -4]}><Bahan map={dinding} /></mesh>
      <mesh geometry={gKusen} position={[0, 0, -4.04]}><Bahan color={WALNUT} /></mesh>
      <Kotak s={[0.05, 3.15, 0.07]} pos={[JX, 2.52, -3.98]} w={WALNUT} />
      {[1.95, 3.0].map((y) => <Kotak key={y} s={[JL * 2, 0.05, 0.07]} pos={[JX, y, -3.98]} w={WALNUT} />)}
      <Kotak s={[2.7, 0.1, 0.42]} pos={[JX, JB - 0.16, -3.82]} map={kayu} />
      {/* tirai berlipat */}
      {[-1, 1].map((a) => [0, 1, 2].map((j) => <Tabung key={`${a}${j}`} a={[0.09, 0.13, 3.7, 12]} pos={[JX + a * (JL + 0.24 + j * 0.15), 2.35, -3.86 + (j % 2) * 0.05]} w={j % 2 ? '#8f2c1f' : '#7d231a'} k={0.95} />))}
      <Tabung a={[0.035, 0.035, 3.7]} pos={[JX, 4.25, -3.82]} r={[0, 0, Math.PI / 2]} w={EMAS} m={0.6} />
      <Kota foto={foto['K01-london']} T={T} />
      {/* dinding samping + lis bawah */}
      {[[-3.6, 1], [4.2, -1]].map(([x, a]) => (
        <group key={x}>
          <mesh geometry={gSamping} position={[x, 2.6, 0]} rotation={[0, (a * Math.PI) / 2, 0]}><Bahan map={dinding} /></mesh>
          <Kotak s={[0.08, 1.0, 8]} pos={[x + a * 0.04, 0.5, 0]} map={kayu} />
          <Kotak s={[0.12, 0.07, 8]} pos={[x + a * 0.06, 1.03, 0]} w={EMAS} m={0.4} k={0.5} />
        </group>
      ))}
      {[[-2.0, 3.2], [3.0, 2.4]].map(([x, l]) => (
        <group key={x}><Kotak s={[l, 1.0, 0.07]} pos={[x, 0.5, -3.96]} map={kayu} /><Kotak s={[l, 0.07, 0.11]} pos={[x, 1.03, -3.94]} w={EMAS} m={0.4} k={0.5} /></group>
      ))}
      {/* papan kasus di dinding kiri */}
      <group position={[-3.55, 2.2, -1]} rotation={[0, Math.PI / 2, 0]}>
        <Kotak s={[2.55, 2.25, 0.06]} pos={[0, 0, 0]} map={kayu} />
        <Kotak s={[2.3, 2.0, 0.02]} pos={[0, 0, 0.035]} map={foto['T03-gabus'] ?? T.gabus} k={1} />
        {kartu.map(([x, y, j], n) => (
          <group key={n} position={[x, y, 0.07 + n * 0.001]} rotation={[0, 0, (random(`m${n}`) - 0.5) * 0.3]}>
            <Datar s={[0.43, 0.46]} pos={[0.02, -0.03, -0.012]} map={T.bayang} o={0.8} />
            <Datar s={[0.34, 0.37]} pos={[0, 0, 0]} w="#f8f2e2" />
            <Potongan map={benda[BUKTI_PAPAN[n % BUKTI_PAPAN.length]]} l={0.31} pos={[0, -0.018, 0.006]} />
            <mesh position={[0, 0.155, 0.02]}><sphereGeometry args={[0.026, 16, 12]} /><Bahan color={n % 3 ? MERAH : EMAS} logam={0.4} /></mesh>
          </group>
        ))}
        {benang.map(([a, b], n) => {
          const [x1, y1] = kartu[a], [x2, y2] = kartu[b], dx = x2 - x1, dy = y2 - y1;
          return <Kotak key={n} s={[Math.hypot(dx, dy), 0.011, 0.008]} pos={[(x1 + x2) / 2, (y1 + y2) / 2 + 0.155, 0.03]} r={[0, 0, Math.atan2(dy, dx)]} w={MERAH} />;
        })}
      </group>
      {/* meja */}
      <Datar s={[4.2, 2.6]} pos={[0, 0.015, 0.15]} r={[-Math.PI / 2, 0, 0]} map={T.bayang} o={1} />
      <Kotak s={[2.9, 0.1, 1.55]} pos={[0, 0.85, 0.15]} map={kayu} k={0.5} />
      <Kotak s={[2.3, 0.012, 1.1]} pos={[0, 0.904, 0.15]} map={foto['T04-kulit'] ?? T.kulit} k={0.65} />
      {[-1.1, 1.1].map((x) => (
        <group key={x}>
          <Kotak s={[0.62, 0.8, 1.35]} pos={[x, 0.4, 0.15]} map={kayu} />
          {[0.62, 0.36, 0.12].map((y) => <Kotak key={y} s={[0.2, 0.035, 0.03]} pos={[x, y, 0.845]} w={EMAS} m={0.7} k={0.35} />)}
        </group>
      ))}
      {/* lampu bankir */}
      <group position={[-1.22, 0.91, -0.5]}>
        <Tabung a={[0.16, 0.19, 0.05]} pos={[0, 0.025, 0]} w={EMAS} m={0.75} k={0.3} />
        <Tabung a={[0.022, 0.022, 0.42]} pos={[0, 0.25, 0]} w={EMAS} m={0.75} k={0.3} />
        <Tabung a={[0.15, 0.15, 0.46, 28]} pos={[0.04, 0.47, 0.03]} r={[0, 0, Math.PI / 2]} w="#e8b84a" nyala="#8a5a12" k={0.35} />
      </group>
      {/* barang bukti rebah di meja */}
      <Potongan map={benda['p-kaca']} l={0.5} pos={[1.17, 0.918, 0.44]} r={[-Math.PI / 2, 0, 0.3]} />
      <Potongan map={benda['p-sidik']} l={0.34} pos={[1.17, 0.916, 0.03]} r={[-Math.PI / 2, 0, -0.2]} />
      <Potongan map={benda['p-rahasia']} l={0.4} pos={[-1.18, 0.916, 0.02]} r={[-Math.PI / 2, 0, 0.18]} />
      <Potongan map={benda['p-pipa']} l={0.27} pos={[-1.22, 0.919, -0.22]} r={[-Math.PI / 2, 0, 0.1]} />
      {/* buku, kertas, cangkir, jam saku, pena */}
      {[[MERAH, 0], [KARAMEL, 1], ['#4f5a2a', 2]].map(([w, n]) => (
        <group key={n as number} position={[1.2, 0.95 + (n as number) * 0.09, -0.3]} rotation={[0, (n as number) * 0.22 - 0.2, 0]}>
          <Kotak s={[0.46, 0.085, 0.34]} pos={[0, 0, 0]} w={w as string} />
          <Kotak s={[0.44, 0.06, 0.02]} pos={[0, 0, 0.165]} w={KREM} />
        </group>
      ))}
      <Tabung a={[0.11, 0.09, 0.17]} pos={[0.74, 0.99, -0.55]} w={KREM} k={0.3} />
      <Tabung a={[0.095, 0.095, 0.01]} pos={[0.74, 1.078, -0.55]} w="#3a2110" k={0.2} />
      <Tabung a={[0.1, 0.1, 0.035]} pos={[-1.2, 0.93, 0.55]} w={EMAS} m={0.8} k={0.3} />
      <Tabung a={[0.082, 0.082, 0.004]} pos={[-1.2, 0.95, 0.55]} w={KREM} />
      <Tabung a={[0.014, 0.014, 0.42]} pos={[-1.18, 0.925, 0.33]} r={[0, 1.45, Math.PI / 2]} w={TINTA} k={0.3} />
      {lembar.map((l) => <LembarKasus key={l.slot.id} {...l} bayang={T.bayang} />)}
      {(p as any).atmosfer !== false ? <Atmosfer jendela={{x: JX, l: JL, b: JB, t: JT}} /> : null}
      {/* kursi di belakang meja */}
      <group position={[-0.25, 0, -1.15]} rotation={[0, 0.25, 0]}>
        <Kotak s={[0.85, 0.16, 0.75]} pos={[0, 0.6, 0]} w="#6e3f22" k={0.5} />
        <Kotak s={[0.85, 1.05, 0.16]} pos={[0, 1.2, -0.34]} w="#6e3f22" k={0.5} />
        <Tabung a={[0.08, 0.08, 0.85]} pos={[0, 1.74, -0.34]} r={[0, 0, Math.PI / 2]} w="#6e3f22" />
        {[-0.46, 0.46].map((x) => <Kotak key={x} s={[0.14, 0.34, 0.72]} pos={[x, 0.82, 0]} w="#5d331a" />)}
        <Tabung a={[0.05, 0.05, 0.55]} pos={[0, 0.28, 0]} w={TINTA} />
      </group>
      {/* rak buku di dinding kanan */}
      <group position={[4.0, 0, -1.9]} rotation={[0, -Math.PI / 2, 0]}>
        <Kotak s={[2.5, 3.6, 0.06]} pos={[0, 1.8, -0.15]} w="#3f2712" />
        {[-1.27, 1.27].map((x) => <Kotak key={x} s={[0.08, 3.6, 0.36]} pos={[x, 1.8, 0]} map={kayu} />)}
        {[0.1, 0.8, 1.5, 2.2, 2.9, 3.6].map((y, r) => (
          <group key={y}>
            <Kotak s={[2.5, 0.07, 0.36]} pos={[0, y, 0]} map={kayu} />
            {r < 5 ? Array.from({length: 15}, (_, k) => { const t = 0.42 + random(`bk${r}${k}`) * 0.18; return <Kotak key={k} s={[0.11, t, 0.24]} pos={[-1.12 + k * 0.158, y + 0.035 + t / 2, 0]} w={[MERAH, WALNUT, EMAS, '#4f5a2a', KARAMEL, KREM][Math.floor(random(`bw${r}${k}`) * 6)]} />; }) : null}
          </group>
        ))}
      </group>
      {/* jam dinding dan bingkai */}
      <group position={[-2.3, 3.0, -3.9]}>
        <Tabung a={[0.42, 0.42, 0.09, 40]} pos={[0, 0, 0]} r={[Math.PI / 2, 0, 0]} w={WALNUT} />
        <mesh position={[0, 0, 0.051]}><circleGeometry args={[0.34, 40]} /><Bahan color={KREM} /></mesh>
        <Kotak s={[0.025, 0.24, 0.01]} pos={[0, 0.1, 0.065]} w={TINTA} /><Kotak s={[0.17, 0.025, 0.01]} pos={[0.07, 0, 0.065]} w={TINTA} />
      </group>
    </group>
  );
};

// lembar kasus: kertas asli dengan bayangan, dipaku di papan atau tergeletak di meja
const LembarKasus: React.FC<{slot: Slot; isi: any; no: number; bayang: THREE.Texture}> = ({slot, isi, no, bayang}) => {
  const map = useMemo(() => lembarKertas(slot.id, slot.h / slot.w, isi, no), [slot.id, slot.w, slot.h, isi, no]);
  const q = useMemo(() => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...slot.kanan), new THREE.Vector3(...slot.atas), new THREE.Vector3(...slot.n))), [slot.id]);
  return (
    <group position={slot.c} quaternion={q}>
      <Datar s={[slot.w * 1.22, slot.h * 1.16]} pos={[0.018, -0.022, -0.0015]} map={bayang} o={0.9} />
      <mesh><planeGeometry args={[slot.w, slot.h]} /><meshBasicMaterial map={map} transparent alphaTest={0.5} /></mesh>
      {slot.papan ? <mesh position={[0, slot.h / 2 - 0.022, 0.012]}><sphereGeometry args={[0.019, 18, 14]} /><Bahan color={MERAH} logam={0.35} /></mesh> : null}
    </group>
  );
};

const Kamera: React.FC<{p: Pose}> = ({p}) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(...p.pos); camera.up.set(...basis(p).y); camera.lookAt(...p.lihat); camera.updateMatrixWorld();
  return null;
};

// adegan: daftar adegan; diam: sudut tetap (thumbnail)
export const Ruang3D: React.FC<{adegan: any[]; diam?: Stasiun}> = ({adegan, diam}) => {
  const f = useCurrentFrame();
  const {width: w, height: h, fps} = useVideoConfig();
  const foto = useFoto();
  const benda = useBenda();
  const [huruf, setHuruf] = useState(false);
  const [tunggu] = useState(() => delayRender('huruf lembar'));
  useEffect(() => {
    const contoh = 'Aaبت';
    Promise.all(['900 56px Fraunces', '500 34px "Libre Franklin"', '700 30px "Courier Prime"', '700 40px "Noto Naskh Arabic"', '56px "Bebas Neue"'].map((h) => document.fonts.load(h, contoh)))
      .then(() => { setHuruf(true); continueRender(tunggu); });
  }, [tunggu]);
  let i = 0;
  adegan.forEach((a, k) => { if (f >= Math.round(a.mulai * fps)) i = k; });
  // isi tiap lembar: adegan TERAKHIR yang memakainya sebelum adegan ini (yang sedang dibuka tetap bersih)
  const lembar = daftarSlot(w, h).map((slot) => {
    let no = -1;
    for (let j = 0; j < i && !diam; j++) if (slotAdegan(adegan, j, w, h)?.id === slot.id) no = j;
    const kini = !diam && slotAdegan(adegan, i, w, h)?.id === slot.id;
    return {slot, isi: kini || no < 0 || !huruf ? null : adegan[no], no: kini ? -2 : no};
  });
  const pose = kameraFrame(adegan, f, fps, w, h, diam);
  // dirender 3/4 resolusi lalu dibesarkan: latar sedikit lembut, teks tetap tajam, render jauh lebih cepat
  const K = 0.75;
  return (
    <AbsoluteFill style={{background: WALNUT}}>
      {foto && benda ? (
        <div style={{width: Math.round(w * K), height: Math.round(h * K), transformOrigin: '0 0', transform: `scale(${w / Math.round(w * K)}, ${h / Math.round(h * K)})`}}>
        <ThreeCanvas width={Math.round(w * K)} height={Math.round(h * K)} flat camera={{fov: fov(w, h), near: 0.1, far: 60}}>
          <Kamera p={pose} />
          <Ruangan benda={benda} foto={foto} lembar={lembar} />
        </ThreeCanvas>
        </div>
      ) : null}
      {/* color grade: tengah hangat, tepi bawah dan atas sejuk */}
      {(p as any).atmosfer !== false ? <AbsoluteFill style={{mixBlendMode: 'soft-light', background: 'radial-gradient(ellipse 80% 62% at 55% 45%, rgba(255,196,96,.55) 0%, rgba(255,196,96,0) 55%, rgba(16,52,66,.75) 100%)'}} /> : null}
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${w * 0.22}px rgba(42,24,4,.55)`}} />
    </AbsoluteFill>
  );
};
