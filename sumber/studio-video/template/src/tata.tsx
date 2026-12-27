// Tata letak per rasio: tiap jenis isi punya wilayah sendiri yang TIDAK berpotongan.
//   kepala  : label PETUNJUK + judul kecil (kaligrafi)
//   isi     : judul, kartu, peragaan (otomatis mengecil bila tidak muat)
//   caption : teks narasi
//   tokoh   : karakter, selalu menempel di tepi bawah
import React, {useContext, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {continueRender, delayRender, getInputProps, useVideoConfig} from 'remotion';
import p from './proyek.json';

export type Kotak = {x: number; y: number; w: number; h: number};
export type Tata = {kepala: Kotak; isi: Kotak; caption: Kotak; tokoh: Kotak | null};

// angka dalam piksel kanvas asli (sisi pendek 1080). Ruang tepi 9:16 mengikuti tombol TikTok/Reels/Shorts.
export const tata = (W: number, H: number, tokoh: boolean, kiri: boolean, baki = false): Tata => {
  const cap = !!(p as any).caption?.aktif;
  const k = (x: number, y: number, x2: number, y2: number): Kotak => ({x, y, w: x2 - x, h: y2 - y});
  const sisi = (lebarTokoh: number) => ({ // kolom isi dan kolom tokoh berdampingan
    a: kiri ? lebarTokoh : 0, b: kiri ? W : W - lebarTokoh,
    t: kiri ? k(0, 0, lebarTokoh, H) : k(W - lebarTokoh, 0, W, H),
  });
  if (W > H) { // 16:9
    const s = sisi(tokoh ? W * 0.3 : 0), m = W * 0.05;
    const x = s.a + (kiri && tokoh ? 0 : m), x2 = s.b - (!kiri && tokoh ? 0 : m);
    return {kepala: k(W * 0.05, 52, W * 0.95, 160), isi: k(x, 195, x2, cap ? H - 240 : H - 80),
      caption: k(x, H - 215, x2, H - 65), tokoh: tokoh ? {...s.t, y: 195, h: H - 195} : null};
  }
  if (H / W < 1.5) { // 1:1 dan 4:5 : tokoh di sudut bawah, caption di sebelahnya (isi memakai lebar penuh)
    const lt = H === W ? 340 : 430, th = H === W ? 320 : 430, atas = H - th;
    const t = tokoh ? k(kiri ? 0 : W - lt, atas + 10, kiri ? lt : W, H) : null;
    const c = tokoh ? k(kiri ? lt + 15 : 65, H - (H === W ? 230 : 280), kiri ? W - 65 : W - lt - 15, H - 70) : k(65, H - 235, W - 65, H - 70);
    return {kepala: k(65, 50, W - 65, H === W ? 160 : 190), isi: k(70, H === W ? 190 : 225, W - 70, tokoh ? atas - 10 : cap ? H - 260 : H - 75), caption: c, tokoh: t};
  }
  // 9:16 : kepala, isi, caption, tokoh bertumpuk ke bawah
  const batas = tokoh ? H - 600 : H - 360; // di bawah ini milik tokoh atau tombol aplikasi
  const capBawah = batas - 10, capAtas = capBawah - 170;
  const t = tokoh ? k(kiri ? 0 : W * 0.4, H - 570, kiri ? W * 0.6 : W, H) : null;
  return {kepala: k(70, 105, W - 70, 285), isi: k(70, 325, W - 70, cap ? capAtas - 25 : batas - (baki ? 150 : 10)), caption: k(80, capAtas, W - 80, capBawah), tokoh: t};
};

// Di 1:1 (layar paling pendek) peragaan dan diagram butuh seluruh ruang agar hurufnya besar: tokoh disembunyikan.
const PADAT = ['daftar', 'tebak', 'timbangan', 'tangga', 'lini', 'sinyal', 'jejak', 'deduksi', 'ponsel', 'laptop', 'tombol', 'jaringan', 'pindai', 'jam', 'peta', 'dokumen', 'produk', 'gejala', 'kriteria', 'cocok', 'jujur', 'ajakan'];
export const pakaiTokoh = (a: any, W: number, H: number) => !!a.karakter && !(W === H && PADAT.includes(a.jenis) && !a.paksaTokoh);

// Ukuran ruang isi (satuan desain) yang dibaca komponen adegan lewat usePas()
export const Ruang = React.createContext<{w: number; h: number} | null>(null);
export const useRuang = () => {
  const r = useContext(Ruang);
  const {width, height} = useVideoConfig();
  return r ?? {w: width, h: height};
};

// Menaruh isi tepat di dalam kotak: diukur, lalu diperkecil seperlunya. Tidak mungkin keluar kotak.
export const Pas: React.FC<{kotak: Kotak; zoom?: number; lebar?: number; bawah?: boolean; hanyaLebar?: boolean; nama?: string; children: React.ReactNode}> = ({kotak, zoom = 1, lebar, bawah, hanyaLebar, nama, children}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(zoom);
  const [siap, setSiap] = useState(false);
  const [tahan] = useState(() => delayRender('ukur tata letak'));
  useEffect(() => { document.fonts.ready.then(() => setSiap(true)); return () => continueRender(tahan); }, [tahan]);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !el.offsetWidth || !el.offsetHeight) return;
    const baru = Math.min(zoom, kotak.w / el.offsetWidth, hanyaLebar ? zoom : kotak.h / el.offsetHeight);
    if (Math.abs(baru - s) > 0.003) setS(baru);
  });
  useEffect(() => { if (siap) continueRender(tahan); }, [siap, tahan]);
  return (
    <div style={{position: 'absolute', left: kotak.x, top: kotak.y, width: kotak.w, height: kotak.h, display: 'flex', justifyContent: 'center', alignItems: bawah ? 'flex-end' : 'center'}}>
      <div ref={ref} style={{flex: 'none', width: lebar ?? 'max-content', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', scale: String(s), transformOrigin: bawah ? '50% 100%' : '50% 50%'}}>{children}</div>
      {nama && (getInputProps() as any).cek && s < zoom * 0.72 ? (
        <div style={{position: 'absolute', top: 0, left: 0, background: '#e00000', color: '#fff', font: '800 44px sans-serif', padding: '6px 16px'}}>TERLALU PADAT {Math.round((s / zoom) * 100)}%</div>
      ) : null}
    </div>
  );
};

// Ruang isi satu adegan: menyediakan ukuran desain lalu mengepaskannya
export const Isi: React.FC<{kotak: Kotak; nama?: string; children: React.ReactNode}> = ({kotak, nama, children}) => {
  const {width, height} = useVideoConfig();
  const zoom = Math.min(width, height) / 1080;
  const w = Math.round(kotak.w / zoom), h = Math.round(kotak.h / zoom);
  return <Ruang.Provider value={{w, h}}><Pas kotak={kotak} zoom={zoom} lebar={w} nama={nama}>{children}</Pas></Ruang.Provider>;
};
