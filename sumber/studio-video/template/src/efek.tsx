// Efek suasana ruang detektif: hujan di kaca, berkas cahaya, debu, lampu dinding berpijar, pantulan meja, uap kopi.
// Semua dihitung dari nomor frame (hasil render selalu sama) dan tanpa post-processing, jadi ringan di CPU.
// Tidak ada yang digambar di atas lembar kasus. Matikan lewat proyek.json: "atmosfer": false.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';

type V = [number, number, number];
const tekstur = (w: number, h: number, gambar: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; gambar(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const pijar = (g: CanvasRenderingContext2D) => {
  const m = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  m.addColorStop(0, 'rgba(255,255,255,1)'); m.addColorStop(0.3, 'rgba(255,255,255,.45)'); m.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = m; g.fillRect(0, 0, 128, 128);
};
// berkas: terang di atas, memudar ke bawah dan ke kedua tepi
const berkas = (g: CanvasRenderingContext2D) => {
  for (let x = 0; x < 128; x++) {
    const tepi = Math.sin((Math.PI * (x + 0.5)) / 128) ** 2;
    const m = g.createLinearGradient(0, 0, 0, 256);
    m.addColorStop(0, `rgba(255,255,255,${tepi})`); m.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = m; g.fillRect(x, 0, 1, 256);
  }
};
// tetes air di kaca: bayangan gelap di bawah, kilau di atas (kesan membiaskan cahaya)
const tetes = (jumlah: number, alur: boolean) => (g: CanvasRenderingContext2D) => {
  for (let k = 0; k < jumlah; k++) {
    const x = random(`hx${jumlah}${k}`) * 512, y = random(`hy${jumlah}${k}`) * 512, r = 1.2 + random(`hr${jumlah}${k}`) ** 3 * 5;
    if (alur) {
      const p = 25 + random(`hp${k}`) * 70, m = g.createLinearGradient(0, y - p, 0, y);
      m.addColorStop(0, 'rgba(255,252,240,0)'); m.addColorStop(1, 'rgba(255,252,240,.6)');
      g.fillStyle = m; g.fillRect(x - 1, y - p, 2, p);
    }
    g.fillStyle = 'rgba(70,45,20,.38)'; g.beginPath(); g.ellipse(x, y + r * 0.3, r * 0.85, r * 1.15, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,253,244,.85)'; g.beginPath(); g.arc(x - r * 0.25, y - r * 0.3, r * 0.45, 0, 7); g.fill();
  }
};

const Cahaya: React.FC<{map: THREE.Texture; s: [number, number]; pos: V; w: string; o: number; r?: V}> = ({map, s, pos, w, o, r}) => (
  <mesh position={pos} rotation={r}><planeGeometry args={s} /><meshBasicMaterial map={map} color={w} transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>
);
const Pijar: React.FC<{map: THREE.Texture; pos: V; l: number; w: string; o: number}> = ({map, pos, l, w, o}) => (
  <sprite position={pos} scale={[l, l, 1]}><spriteMaterial map={map} color={w} transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
);
// berkas dari titik a (jendela) ke titik b (lantai), lebar l
const Berkas: React.FC<{map: THREE.Texture; a: V; b: V; l: number; o: number}> = ({map, a, b, l, o}) => {
  const [panjang, q] = useMemo(() => {
    const atas = new THREE.Vector3(...a).sub(new THREE.Vector3(...b));
    const p = atas.length(); atas.normalize();
    const kanan = new THREE.Vector3(1, 0, 0).addScaledVector(atas, -atas.x).normalize();
    const n = new THREE.Vector3().crossVectors(kanan, atas);
    return [p, new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(kanan, atas, n))] as const;
  }, []);
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q}>
      <planeGeometry args={[l, panjang]} /><meshBasicMaterial map={map} color="#ffdc94" transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
    </mesh>
  );
};

export const Atmosfer: React.FC<{jendela: {x: number; l: number; b: number; t: number}}> = ({jendela: j}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const d = f / fps;
  const T = useMemo(() => ({
    pijar: tekstur(128, 128, pijar), berkas: tekstur(128, 256, berkas),
    diam: tekstur(512, 512, tetes(230, false)), alir: tekstur(512, 512, tetes(46, true)),
  }), []);
  // kaca: bentuk jendela lengkung, UV dalam satuan dunia
  const kaca = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(j.x - j.l, j.b); s.lineTo(j.x + j.l, j.b); s.lineTo(j.x + j.l, j.t); s.absarc(j.x, j.t, j.l, 0, Math.PI, false); s.lineTo(j.x - j.l, j.b);
    const g = new THREE.ShapeGeometry(s, 32), uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.6, uv.getY(i) / 1.6);
    return g;
  }, []);
  T.alir.wrapS = T.alir.wrapT = THREE.RepeatWrapping;
  T.alir.offset.set(0, (d * 0.16) % 1);
  T.diam.wrapS = T.diam.wrapT = THREE.RepeatWrapping;
  const DINDING = [-1.68, 2.98] as const;
  return (
    <group>
      {/* gerimis di kaca */}
      {[T.diam, T.alir].map((map, k) => (
        <mesh key={k} geometry={kaca} position={[0, 0, -4.015 + k * 0.004]}><meshBasicMaterial map={map} transparent opacity={k ? 0.6 : 0.75} depthWrite={false} /></mesh>
      ))}
      {/* berkas cahaya sore dan debu yang melayang di dalamnya */}
      <Berkas map={T.berkas} a={[0.35, 3.3, -3.9]} b={[-2.1, 0.02, -0.9]} l={1.0} o={0.55} />
      <Berkas map={T.berkas} a={[1.2, 3.1, -3.9]} b={[-0.75, 0.02, -0.95]} l={0.6} o={0.4} />
      <Berkas map={T.berkas} a={[1.5, 2.7, -3.9]} b={[1.9, 0.02, -1.6]} l={0.65} o={0.24} />
      {Array.from({length: 42}, (_, k) => {
        const u = (random(`du${k}`) + d * 0.012) % 1, goyang = Math.sin(d * 0.6 + k) * 0.05;
        const x = 0.75 - u * 1.9 + (random(`dx${k}`) - 0.5) * 0.9 + goyang, y = 3.0 - u * 2.6 + (random(`dy${k}`) - 0.5) * 0.5, z = -3.7 + u * 2.1;
        return <Pijar key={k} map={T.pijar} pos={[x, y, z]} l={0.018 + random(`dl${k}`) * 0.022} w="#fff0c4" o={0.75 * Math.sin(Math.PI * u)} />;
      })}
      {/* dua lampu dinding kuningan */}
      {DINDING.map((x) => (
        <group key={x} position={[x, 2.35, -3.93]}>
          <mesh><boxGeometry args={[0.13, 0.26, 0.05]} /><meshBasicMaterial color="#8a6424" /></mesh>
          <mesh position={[0, 0.17, 0.12]}><cylinderGeometry args={[0.08, 0.13, 0.19, 20]} /><meshBasicMaterial color="#ffe3a0" /></mesh>
          <Cahaya map={T.pijar} s={[1.5, 2.1]} pos={[0, 0.22, -0.02]} w="#ffbd58" o={0.5} />
          <Pijar map={T.pijar} pos={[0, 0.18, 0.2]} l={0.55} w="#ffd98a" o={0.6} />
        </group>
      ))}
      {/* lampu bankir: pijar dan genangan cahaya di bawah lembar (lembar ada di y 0.914) */}
      <Pijar map={T.pijar} pos={[-1.18, 1.36, -0.45]} l={0.66} w="#ffcf6e" o={0.55} />
      <Cahaya map={T.pijar} s={[1.5, 1.1]} pos={[-0.85, 0.912, -0.2]} r={[-Math.PI / 2, 0, 0]} w="#ffb84d" o={0.42} />
      <Cahaya map={T.pijar} s={[2.2, 0.5]} pos={[0.25, 0.9115, -0.3]} r={[-Math.PI / 2, 0, 0.12]} w="#fff0cf" o={0.14} />
      {/* uap kopi */}
      {Array.from({length: 9}, (_, k) => {
        const u = (d * 0.28 + k / 9) % 1;
        return <Pijar key={k} map={T.pijar} pos={[0.74 + Math.sin(u * 7 + k) * 0.035 * u, 1.11 + u * 0.48, -0.55]} l={0.07 + u * 0.17} w="#fff7e6" o={0.42 * Math.sin(Math.PI * u)} />;
      })}
    </group>
  );
};
