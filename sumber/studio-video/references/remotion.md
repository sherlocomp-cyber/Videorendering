# Menambah adegan custom
Aturan wajib:
- Semua gerak dari `useCurrentFrame()` dengan `interpolate`/`spring`; CSS transition/animation
  dan kelas animasi tidak ikut terender.
- Selalu `extrapolateLeft/Right: 'clamp'`.
- Acak pakai `random('benih')` dari remotion, bukan Math.random.
- Gambar `<Img>`, video `<OffthreadVideo muted>`, file lewat `staticFile()`.
- Jangan memuat font/gambar dari internet; font lewat paket @fontsource. Pakai hanya Playfair Display
  (judul), Montserrat (isi), Cairo (Arab), Bebas Neue (tema gelap/neon). Jangan menambah huruf kaligrafi
  atau dekoratif. Playfair memakai angka gaya lama; `index.tsx` sudah memaksa `lining-nums`.
- Adegan custom sudah dikurung di wilayah isi. Ambil ukurannya dari `useRuang()` (`{w, h}`), bukan `useVideoConfig()`,
  dan bungkus isi dengan `<Isi kotak={{x: 0, y: 0, w, h}}>` (dari `./tata`) agar otomatis mengecil bila tidak muat.

```tsx
const Stempel = ({a, t}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 9}});
  return <AbsoluteFill style={{justifyContent:'center', alignItems:'center'}}>
    <div style={{scale: String(3 - 2 * s), rotate:'-8deg', border:`8px solid ${t.aksen}`,
      padding: 40, fontSize: 110, color: t.aksen, fontFamily: t.judul}}>{a.teks}</div>
  </AbsoluteFill>;
};
export const CUSTOM = {stempel: Stempel};
```
Lisensi Remotion gratis untuk perorangan dan tim kecil (sampai 3 orang); perusahaan lebih besar
perlu lisensi (cek remotion.dev/license).
