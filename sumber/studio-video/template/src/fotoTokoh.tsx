// Tokoh SHERLOCOMP foto-realistis: potongan dari lembar karakter brand (public/foto/*.webp), dihidupkan dengan Remotion.
// Pose = gambar utuh (bukan boneka). Gerak: masuk dengan pegas, napas, goyang halus, bicara, lompat kaget, masuk dari tepi (jalan/lari).
import React from 'react';
import {Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// ukuran asli tiap potongan [lebar, tinggi]
export const UKURAN: Record<string, [number, number]> = {'laptop-duduk':[250,143],'pikir-duduk':[128,151],'baca2':[141,197],'laptop-pegang':[158,174],'depan':[126,304],'serong':[105,305],'belakang':[110,304],'hero-kaca':[193,418],'hero-besar':[263,650],'lari':[248,254],'lari-tunjuk':[165,197],'lari-alat':[174,204],'lari-foto':[203,227],'mengendap':[165,246],'jongkok':[138,147],'jongkok-kaca':[136,193],'baca':[103,207],'baca-alat':[147,202],'tablet':[102,244],'silang-penuh':[81,236],'berdiri':[95,245],'kaca-naik':[120,246],'ide':[184,219],'pikir-penuh':[113,208],'teropong':[116,193],'topi-penuh':[107,201],'jelaskan':[223,193],'jempol':[180,185],'tawar':[151,198],'periksa':[151,182],'periksa2':[131,188],'bingung':[195,175],'laptop':[179,164],'pikir':[124,154],'foto':[119,153],'silang':[88,152],'jempol2':[92,147],'silang2':[85,151],'silang3':[86,145],'pikir2':[82,147],'p-kaca':[76,143],'p-pipa':[82,57],'p-kamera':[105,77],'p-laptop':[123,88],'p-catatan':[96,86],'p-berkas':[90,95],'p-sidik':[74,91],'p-jam':[91,92],'p-topi':[110,75],'p-tas':[96,71],'p-rahasia':[100,75],'p-tanya':[51,68],'p-seru':[24,60],'p-target':[70,69],'p-panel':[168,67],'p-map':[83,65],'p-peta':[94,67],'p-teropong':[117,76],'p-ampul':[45,109],'p-bukti':[97,102],'p-lentera':[41,173],'p-kota':[541,180],'wa01':[160,178],'wb01':[158,179],'wa02':[168,176],'wb02':[156,177],'wa03':[152,178],'wb03':[154,177],'wa04':[147,176],'wb04':[154,178],'wa05':[152,176],'wb05':[155,176],'wa06':[130,177],'wb06':[156,177],'wa07':[158,155],'wb07':[150,177],'wa08':[156,155],'wb08':[164,177],'wa09':[148,155],'wb09':[159,177],'wa10':[142,155],'wb10':[156,176],'wa11':[141,155],'wb11':[159,176],'wa12':[140,155],'wb12':[159,177],'v-A':[56,44],'v-E':[56,44],'v-I':[60,45],'v-O':[57,45],'v-BP':[48,44],'v-M':[46,43],'v-FV':[46,42],'v-SZ':[47,41],'v-TH':[51,43],'v-DT':[43,31],'v-L':[44,29],'v-R':[41,30],'v-WQ':[46,32],'v-CHSH':[48,32],'v-rest1':[59,35],'v-rest2':[57,38],'v-rest3':[63,46],'v-rest4':[64,38],'f-baca':[157,210],'f-berdiri':[120,334],'f-buku':[174,221],'f-duduk':[187,271],'f-foto':[208,248],'f-jalan':[150,338],'f-jempol':[162,219],'f-jongkok':[261,259],'f-kaca':[143,385],'f-laptop':[208,205],'f-lari':[194,315],'f-pikir':[165,220],'f-ponsel':[139,216],'f-semangat':[179,218],'f-silang':[143,393],'f-tablet':[137,375],'f-tunjuk':[222,226],'f-w-bicara1':[160,192],'f-w-bicara2':[158,193],'f-w-bicara3':[161,193],'f-w-depanbuka':[149,191],'f-w-kedip':[157,192],'f-w-merem':[155,191],'f-w-senyum':[154,193],'f-w-serius':[154,191],'f-w-simpul':[155,190],'m-f-w-senyum-1':[154,193],'m-f-w-senyum-2':[154,193],'m-f-w-serius-1':[154,191],'m-wa05-1':[152,176],'m-wb01-1':[158,179],'m-wb01-2':[158,179],'m-wb04-1':[154,178],'m-wb04-2':[154,178],'m-wb07-1':[150,177],'m-wb07-2':[150,177]};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Catatan: 'topi-penuh', 'teropong', 'pikir-penuh' di lembar asli terpotong di paha, jadi hanya dipakai sebagai d (setengah badan).
// p = badan penuh, d = setengah badan (dipakai bila tampil "dekat"/Potret). Tanpa d: badan penuh dipakai lalu kakinya terpotong tepi layar.
// ref = tinggi badan standar tiap lembar (A: 304, B: 245, tokoh besar: 418 / 650) agar ukuran antarpose seragam.
type Pose = {p: string; d?: string};
export const POSE_FOTO: Record<string, Pose> = {
  diam: {p: 'depan', d: 'silang'},
  jelaskan: {p: 'serong', d: 'jelaskan'},
  tawar: {p: 'serong', d: 'tawar'},
  tunjuk: {p: 'ide'},
  ide: {p: 'ide'},
  pikir: {p: 'silang-penuh', d: 'pikir'},
  kaget: {p: 'ide', d: 'bingung'},
  senang: {p: 'ide', d: 'jempol2'},
  jempol: {p: 'ide', d: 'jempol2'},
  jalan: {p: 'mengendap'},
  lari: {p: 'lari'},
  jongkok: {p: 'jongkok'},
  lentera: {p: 'kaca-naik', d: 'tawar'},
  periksa: {p: 'hero-kaca', d: 'periksa'},
  kaca: {p: 'hero-besar', d: 'periksa2'},
  baca: {p: 'baca'},
  tablet: {p: 'tablet'},
  laptop: {p: 'depan', d: 'laptop'},
  duduk: {p: 'depan', d: 'laptop-duduk'},
  renung: {p: 'silang-penuh', d: 'pikir-duduk'},
  langkah: {p: 'baca2'},
  cemas: {p: 'ide', d: 'laptop-pegang'},
  foto: {p: 'lari-foto', d: 'foto'},
  teropong: {p: 'silang-penuh', d: 'teropong'},
  topi: {p: 'silang-penuh', d: 'topi-penuh'},
  silang: {p: 'silang-penuh', d: 'silang2'},
  belakang: {p: 'belakang'},
};
export const DAFTAR_POSE_FOTO = Object.keys(POSE_FOTO);

// Detektif perempuan (berhijab). Potongan sudah dicerminkan agar menghadap arah yang sama dengan tokoh pria.
const f = (p: string, d?: string): Pose => ({p: `f-${p}`, d: d ? `f-${d}` : undefined});
const POSE_PEREMPUAN: Record<string, Pose> = {
  diam: f('berdiri', 'buku'), jelaskan: f('tablet', 'buku'), tawar: f('berdiri', 'buku'), tunjuk: f('berdiri', 'tunjuk'), ide: f('berdiri', 'semangat'),
  pikir: f('silang', 'pikir'), renung: f('silang', 'pikir'), kaget: f('berdiri', 'semangat'), senang: f('berdiri', 'semangat'), jempol: f('berdiri', 'jempol'),
  periksa: f('kaca'), kaca: f('kaca'), lentera: f('kaca'), jalan: f('jalan'), lari: f('lari'), langkah: f('jalan'), jongkok: f('jongkok'),
  baca: f('tablet', 'baca'), tablet: f('duduk', 'buku'), laptop: f('berdiri', 'laptop'), duduk: f('berdiri', 'laptop'), cemas: f('berdiri', 'laptop'),
  foto: f('foto', 'foto'), teropong: f('foto'), topi: f('silang'), silang: f('silang'), belakang: f('berdiri'), ponsel: f('berdiri', 'ponsel'),
};
const refPerempuan = (n: string) => (/^f-(silang|kaca|tablet|berdiri|jalan)$/.test(n) ? UKURAN[n][1] : 360);

const refPenuh = (n: string) => (n === 'hero-kaca' ? 418 : n === 'hero-besar' ? 650 : /^(berdiri|silang-penuh|tablet|baca|kaca-naik|ide|lari-foto|jongkok-kaca)$/.test(n) ? 245 : 304);
// tinggi acuan tiap potongan setengah badan, disetel supaya ukuran kepala seragam antarpose
const DEKAT: Record<string, number> = {jelaskan: 185, jempol: 172, tawar: 165, periksa: 165, periksa2: 170, bingung: 186, laptop: 165, pikir: 158, foto: 158, silang: 148,
  jempol2: 137, silang2: 140, silang3: 135, pikir2: 125, 'topi-penuh': 165, teropong: 177, 'laptop-duduk': 140, 'pikir-duduk': 150, 'laptop-pegang': 175};
const refDekat = (n: string) => DEKAT[n] ?? 170;
const TANDA: Record<string, string> = {pikir: 'p-tanya', kaget: 'p-seru'};
const BICARA = ['jelaskan', 'tawar', 'tunjuk', 'senang', 'ide', 'jempol', 'periksa', 'kaca', 'lentera', 'diam'];

type Ukur = {w: number; h: number; berkas: string; potong: boolean};
const ukur = (nama: string, tinggi: number, potret: boolean, wanita: boolean): Ukur => {
  const peta = wanita ? POSE_PEREMPUAN : POSE_FOTO;
  const P = peta[nama] ?? peta.diam;
  if (potret && P.d && UKURAN[P.d]) {
    const [w0, h0] = UKURAN[P.d]; const h = tinggi * 0.75 * h0 / (wanita ? 185 : refDekat(P.d));
    return {w: h * w0 / h0, h, berkas: P.d, potong: false};
  }
  const [w0, h0] = UKURAN[P.p]; const h = (potret ? tinggi * 1.1 : tinggi) * h0 / (wanita ? refPerempuan(P.p) : refPenuh(P.p));
  return {w: h * w0 / h0, h, berkas: P.p, potong: potret};
};

export const SherlocompFoto: React.FC<{tinggi: number; cermin?: boolean; diam?: boolean; pose?: string | string[]; potret?: boolean; bicara?: boolean; wanita?: boolean}> = ({tinggi, cermin, diam, pose, potret, bicara = true, wanita = false}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const daftar = (Array.isArray(pose) ? pose : [pose ?? 'diam']).map((x) => ((wanita ? POSE_PEREMPUAN : POSE_FOTO)[x] ? x : 'diam'));
  const bagi = Math.max(1, Math.floor(durationInFrames / daftar.length));
  const ke = diam ? 0 : Math.min(daftar.length - 1, Math.floor(frame / bagi));
  const nama = daftar[ke];
  const lokal = frame - ke * bagi;
  const f = diam ? 0 : frame;
  const ukuran = daftar.map((n) => ukur(n, tinggi, !!potret, wanita));
  const W = Math.max(...ukuran.map((u) => u.w)), H = Math.max(...ukuran.map((u) => u.h));
  const masuk = diam ? 1 : spring({frame: frame - Math.round(fps * 0.15), fps, config: {damping: 12, mass: 0.7}});
  const aksi = diam ? 1 : spring({frame: lokal - (ke ? 0 : Math.round(fps * 0.6)), fps, config: {damping: 9, mass: 0.6}});
  const dariTepi = !diam && ke === 0 && (daftar[0] === 'jalan' || daftar[0] === 'lari');
  const geserX = dariTepi ? (1 - Math.min(1, masuk)) * W * 1.25 * (cermin ? -1 : 1) : 0;
  const lari = dariTepi && masuk < 0.98 ? Math.abs(Math.sin(f / (daftar[0] === 'lari' ? 2.2 : 3.4))) * 0.018 * H : 0;
  const lompat = nama === 'kaget' || nama === 'senang' ? Math.sin(Math.min(1, aksi) * Math.PI) * 0.04 * H : 0;
  const getar = nama === 'kaget' && aksi > 0.2 && aksi < 1.1 ? Math.sin(f * 2.1) * 0.004 * W : 0;
  const condong = (nama === 'tunjuk' || nama === 'periksa' || nama === 'kaca' || nama === 'jongkok' ? -2 : nama === 'kaget' ? 2.5 : 0) * Math.min(1, aksi);
  const napas = diam ? 0 : Math.sin(f / 19);
  const omong = bicara && !diam && BICARA.includes(nama) && !dariTepi ? (Math.sin(f / 4.3) * Math.sin(f / 11)) ** 2 : 0;
  const tanda = TANDA[nama];
  const tandaMasuk = tanda ? Math.min(1, Math.max(0, aksi)) : 0;
  const bayang = !potret ? <div style={{position: 'absolute', left: '50%', bottom: -H * 0.012, width: W * 0.62, height: H * 0.05, marginLeft: -W * 0.31, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(25,18,10,.34), rgba(25,18,10,0))', opacity: Math.min(1, masuk)}} /> : null;
  return (
    <div style={{position: 'relative', width: W, height: H, scale: `${cermin ? -1 : 1} 1`}}>
      {bayang}
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 100%', opacity: Math.min(1, masuk * 1.4),
        translate: `${geserX + getar}px ${(1 - Math.min(1, masuk)) * H * 0.05 - lompat - lari - omong * H * 0.004}px`,
        scale: `${1 + (diam ? 0 : napas * 0.006) + omong * 0.003} ${1 + (diam ? 0 : napas * 0.008) + omong * 0.006}`,
        rotate: `${(diam ? 0 : Math.sin(f / 41) * 0.5 + (dariTepi ? Math.sin(f / 3) * 1.2 * (1 - Math.min(1, masuk)) : 0)) + condong * (cermin ? -1 : 1)}deg`}}>
        {daftar.map((n, i) => {
          const u = ukuran[i];
          const op = i === ke ? (ke > 0 ? interpolate(lokal, [0, 6], [0, 1], clamp) : 1) : i === ke - 1 ? interpolate(lokal, [0, 6], [1, 0], clamp) : 0;
          if (!op) return null;
          return <Img key={n + i} src={staticFile(`foto/${u.berkas}.webp`)} style={{position: 'absolute', left: (W - u.w) / 2, bottom: u.potong ? -u.h * 0.36 : 0, width: u.w, height: u.h, objectFit: 'contain', opacity: op, filter: 'drop-shadow(0 5px 7px rgba(40,28,14,.32))'}} />;
        })}
        {tanda ? <Img src={staticFile(`foto/${tanda}.webp`)} style={{position: 'absolute', left: W * 0.02, top: H - Math.max(...ukuran.map((u) => (u.potong ? u.h * 0.64 : u.h))), height: H * 0.16, transform: `scale(${tandaMasuk}) rotate(${Math.sin(f / 9) * 7}deg)`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 4px 5px rgba(0,0,0,.3))'}} /> : null}
      </div>
    </div>
  );
};

// Wajah besar bergaya "talking head": dipakai untuk hook, reaksi, thumbnail. Mulut berganti mengikuti ritme bicara.
const e1 = (diam: string, mulut = 0): {diam: string; bicara: string[]} => ({diam, bicara: Array.from({length: mulut}, (_, i) => `m-${diam}-${i + 1}`)});
// bicara = bingkai mulut terbuka; kepala identik dengan bingkai diam sehingga tidak bergetar.
const EKSPRESI: Record<string, {diam: string; bicara: string[]}> = {
  netral: e1('wb01', 2), serius: e1('wb07', 2), teriak: e1('wb04', 2), senang: e1('wa05', 1), kedip: e1('wb11'), pikir: e1('wb10'), panik: e1('wb12'),
};
const EKSPRESI_PEREMPUAN: typeof EKSPRESI = {
  netral: e1('f-w-senyum', 2), serius: e1('f-w-serius', 1), teriak: e1('f-w-depanbuka'), senang: e1('f-w-senyum', 2), kedip: e1('f-w-kedip'), pikir: e1('f-w-simpul'), panik: e1('f-w-depanbuka'),
};
const KE_EKSPRESI: Record<string, string> = {diam: 'netral', jelaskan: 'netral', tawar: 'netral', tunjuk: 'serius', periksa: 'serius', pikir: 'pikir', kaget: 'panik', senang: 'senang', jempol: 'senang', ide: 'senang'};
export const WajahFoto: React.FC<{tinggi: number; cermin?: boolean; diam?: boolean; pose?: string | string[]; bicara?: boolean; wanita?: boolean}> = ({tinggi, cermin, diam, pose, bicara = true, wanita = false}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const daftar = Array.isArray(pose) ? pose : [pose ?? 'netral'];
  const bagi = Math.max(1, Math.floor(durationInFrames / daftar.length));
  const ke = diam ? 0 : Math.min(daftar.length - 1, Math.floor(frame / bagi));
  const peta = wanita ? EKSPRESI_PEREMPUAN : EKSPRESI;
  const e = peta[daftar[ke]] ?? peta[KE_EKSPRESI[daftar[ke]] ?? 'netral'];
  // buka-tutup tiap 3 frame, dengan jeda antarfrasa (bukan lip-sync).
  const s = Math.floor(frame / 3);
  const buka = bicara && !diam && e.bicara.length > 0 && s % 2 === 1 && random(`j${Math.floor(frame / 24)}`) > 0.2;
  const pilih = buka ? e.bicara[Math.floor(random(`w${s}`) * e.bicara.length)] : e.diam;
  const [w0, h0] = UKURAN[pilih];
  const h = tinggi * 0.62, w = h * w0 / h0;
  const m = diam ? 1 : spring({frame: frame - Math.round(fps * 0.1), fps, config: {damping: 11, mass: 0.6}});
  return (
    <div style={{width: w, height: h, scale: `${cermin ? -1 : 1} 1`, transformOrigin: '50% 100%'}}>
      <Img key={pilih} src={staticFile(`foto/${pilih}.webp`)} style={{width: '100%', height: '100%', opacity: Math.min(1, m * 1.5), transform: `scale(${0.9 + 0.1 * Math.min(1.08, m)}) translateY(${diam ? 0 : Math.sin(frame / 17) * h * 0.005}px)`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 6px 8px rgba(40,28,14,.32))'}} />
    </div>
  );
};

// Benda foto (potongan lembar brand), dipakai lewat kolom "benda" seperti benda vektor.
export const FOTO_BENDA: Record<string, string> = {
  'kaca-foto': 'p-kaca', 'pipa-foto': 'p-pipa', kamera: 'p-kamera', 'laptop-foto': 'p-laptop', catatan: 'p-catatan', 'berkas-foto': 'p-berkas',
  'sidik-foto': 'p-sidik', 'jam-foto': 'p-jam', 'topi-foto': 'p-topi', tas: 'p-tas', rahasia: 'p-rahasia', target: 'p-target', panel: 'p-panel',
  peta: 'p-peta', teropong: 'p-teropong', ampul: 'p-ampul', bukti: 'p-bukti', 'lentera-foto': 'p-lentera', map: 'p-map', kota: 'p-kota',
};
export const BendaFoto: React.FC<{nama: string; ukuran: number; tunda?: number; diam?: boolean}> = ({nama, ukuran, tunda = 0, diam}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const m = diam ? 1 : spring({frame: f - tunda, fps, config: {damping: 10, mass: 0.7}});
  const berkas = FOTO_BENDA[nama];
  const [w0, h0] = UKURAN[berkas];
  const k = ukuran / Math.max(w0, h0);
  return <Img src={staticFile(`foto/${berkas}.webp`)} style={{width: berkas === 'p-kota' ? w0 * k : ukuran, height: berkas === 'p-kota' ? h0 * k : ukuran, objectFit: 'contain', scale: String(m), rotate: `${(1 - m) * -30 + (diam ? 0 : Math.sin(f / 26) * 2.5)}deg`, translate: `0px ${diam ? 0 : Math.sin(f / 19) * ukuran * 0.02}px`, filter: 'drop-shadow(0 10px 12px rgba(0,0,0,.35))'}} />;
};
