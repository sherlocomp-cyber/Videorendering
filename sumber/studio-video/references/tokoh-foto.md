# Tokoh semi-realistis `sherlocomp` (bawaan sejak v2.3.0)

Sumber: dua lembar karakter brand milik pengguna (`lembar-A.png`, `lembar-B.png`; lembar asli disimpan pengguna di luar skill, `aset-sumber-studio-video.zip`), dipotong per pose menjadi
berkas WebP transparan di `template/public/foto/` (ikut masuk paket zip di `public/foto/`). Hasilnya ilustrasi semi-realistis
bergaya anime-realis (detektif berjubah Inverness dan deerstalker), bukan foto orang sungguhan; jangan menyebutnya foto asli.
Karakter lama bergambar pensil tetap ada: `"karakter": "sherlocomp-pensil"` (alias `pensil`).

## Karakter
| `karakter` | isi |
|---|---|
| `sherlocomp` (alias `foto`) | tokoh semi-realistis, badan penuh atau setengah badan sesuai `tampil` |
| `wajah` (alias `sherlocomp-wajah`) | wajah besar bergaya talking head untuk hook, reaksi, thumbnail; mulut berganti mengikuti ritme bicara |
| `sherlocompa` (alias `perempuan`, `detektif-perempuan`) | detektif perempuan berhijab, gaya sama dengan `sherlocomp`; pose sama ditambah `ponsel` |
| `wajaha` (alias `wajah-perempuan`) | close-up bicara detektif perempuan |
| `sherlocomp-pensil` | gambar pensil dari logo (versi lama) |
| `detektif`, `detektifa`, `duo` | boneka vektor (hanya bila perlu gerak tangan) |

Tampilan: `"tampil"` bawaan "dekat" memakai potongan setengah badan (kepala-pinggul, menempel tepi bawah, tidak melayang);
`"penuh"` memakai badan penuh dengan bayangan di tanah. Pose yang tidak punya potongan setengah badan memakai badan penuh yang kakinya
terpotong tepi layar. `posisi: "kiri"` mencerminkan gambar. Tokoh menghadap ke dalam layar (ke arah teks) bila `posisi` kanan.

## Pose (`pose`, boleh larik: `["pikir","tunjuk"]` berganti halus di tengah adegan)
| pose | penuh | dekat | pakai untuk |
|---|---|---|---|
| diam | berdiri tangan di saku | tangan bersilang | netral |
| jelaskan | berdiri serong | tangan terbuka menjelaskan | isi, penjelasan |
| tawar | berdiri serong | menawarkan tangan | ajakan, "silakan lihat" |
| tunjuk, ide | menunjuk ke samping + ide menyala | (badan penuh dipotong) | menunjuk hal penting, gagasan |
| pikir | tangan bersilang | tangan di dagu | bertanya, merenung (tanda "?" muncul) |
| kaget | (ide) | tangan di topi, cemas | hook, plot twist (tanda "!" muncul, tubuh melompat) |
| senang, jempol | (ide) | jempol | berhasil, jawaban benar |
| periksa | kaca pembesar di mata | kaca pembesar di mata | menyelidiki bukti |
| kaca | kaca pembesar diacungkan ke depan | kaca pembesar di mata | pembuka kasus, hook |
| jalan | mengendap membawa kaca | - | masuk dari tepi layar |
| lari | berlari membawa kaca | - | masuk dari tepi layar, urgensi |
| jongkok | jongkok memeriksa | - | memeriksa jejak |
| baca, tablet | membaca berkas / tablet | - | membaca bukti, data |
| laptop | berdiri | duduk mengetik di laptop | topik komputer, siber |
| foto | memotret sambil melangkah | memotret | dokumentasi bukti |
| teropong | silang | memakai teropong | mengintai |
| topi | silang | memegang topi | ragu |
| silang | tangan bersilang | tangan bersilang | tegas |
| duduk | berdiri | duduk mengetik di meja | kerja di laptop |
| renung | tangan bersilang | duduk, tangan di dagu | menganalisis |
| langkah | berjalan membaca tablet | - | menyelidiki sambil jalan |
| cemas | (ide) | tangan di topi, memeluk laptop | masalah, kehilangan data |
| belakang | tampak belakang | - | menatap ke layar/kota |
| lentera | kaca naik | menawarkan tangan | (tidak lagi memegang lentera; pakai benda `lentera-foto`) |
`jalan`/`lari` sebagai pose pertama = masuk dari tepi layar (kaki memantul). Gerak otomatis: muncul dengan pegas, napas,
goyang halus, mengangguk saat bicara (`bicara: false` mematikan), lompat kecil saat `kaget`/`senang`, silang-pudar 0.2 detik antarpose.
Potongan `topi`, `teropong` di lembar aslinya terpotong di paha: hanya tampil sebagai setengah badan.

## Ekspresi (`karakter: "wajah"`, `pose` = ekspresi)
`netral` `serius` `teriak` `senang` `kedip` `pikir` `panik`. Nama pose biasa dipetakan otomatis (kaget -> panik, pikir -> pikir, senang -> senang).
Saat bicara hanya mulut yang berganti (bingkai `m-*`, kepala identik) tiap 3 frame dengan jeda antarfrasa: ini bukan lip-sync terhadap suara.

## Benda foto (kolom `benda`, di adegan dan thumbnail)
`kaca-foto` `pipa-foto` `kamera` `laptop-foto` `catatan` `berkas-foto` `sidik-foto` `jam-foto` `topi-foto` `tas` `rahasia` (stempel TOP SECRET)
`target` `panel` (layar sidik jari) `peta` `teropong` `ampul` `bukti` (kantong barang bukti) `lentera-foto` `map` `kota` (siluet kota + lampu jalan).
Benda vektor lama (`kaca`, `pipa`, dst.) tetap ada; utamakan yang foto bila tokohnya semi-realistis, agar gayanya sama. Jangan pakai `benda` dan `ilustrasi` sekaligus.

## Aset yang sudah dipotong tetapi belum disambungkan ke animasi
- Bentuk mulut lip-sync (`public/foto/v-*.webp`: A E I O BP M FV SZ TH DT L R WQ CHSH rest1-4). Menempelkannya ke wajah butuh titik mulut tiap potongan; belum ada.
- (laptop duduk, pikir duduk, membaca 2, dan laptop-pegang sudah diambil ulang di v2.3.1)
- 24 wajah (`wa01-12`, `wb01-12`), turnaround (`depan`, `serong`, `belakang`), logo, dan benda lain (`p-*`).
Untuk memakainya: tambah baris di `POSE_FOTO`, `EKSPRESI`, atau `FOTO_BENDA` di `src/fotoTokoh.tsx`.

## Menambah lembar karakter baru
1. Minta pengguna mengunggah PNG transparan (atau `aset-sumber-studio-video.zip` untuk lembar lama); ekstrak di luar folder skill. 2. Salin `scripts/potong_lembar.py`, isi kotak kasar tiap item (x0,y0,x1,y1) di `kotak.json`
(aturan: komponen piksel yang titik beratnya di dalam kotak ikut terambil, jadi tetangga yang menempel tidak ikut).
3. Jalankan, periksa `montase.png`, salin hasil ke `template/public/foto/`, lalu perbarui `UKURAN` dan `POSE_FOTO` di `fotoTokoh.tsx`.

## Mutu aset (sejak v2.4.0)
Potongan digabung dalam `template/foto.pak` (4 byte panjang indeks, indeks JSON [nama, ukuran], lalu isi berkas); `siapkan.py` memecahnya ke `public/foto/`. Untuk menambah aset: pecah, tambahkan, gabung ulang dengan format yang sama. Jangan menyimpan zip di dalam skill.
Semua potongan diperbesar dengan Real-ESRGAN anime (4x, disimpan 3x satuan lembar). `UKURAN` tetap memakai satuan lembar asli,
jadi aset baru dari lembar lain harus dipertajam dengan cara yang sama agar tidak tampak lebih buram. Potongan perempuan
(`f-*`, sumber `lembar-perempuan.png`) sudah dicerminkan. Jangan membuat ulang `m-*` dengan menukar wajah utuh.
`potong_lembar.py` menghasilkan potongan resolusi asli; pakai hanya sebagai langkah awal.
