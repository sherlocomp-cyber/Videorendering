---
name: "studio-video"
description: Membuat video bergaya SHERLOCOMP dengan Remotion (dari audio/transkrip/asset atau ide saja) lengkap dengan animasi, karakter, thumbnail, dan deskripsi siap copy untuk Facebook Pro, TikTok, Shopee Video, atau YouTube, termasuk mode promosi barang berbasis investigasi kebutuhan dan edukasi (affiliate, TikTok Shop, keranjang kuning, Shopee, jualan di FB Pro). Hasil akhir HANYA satu zip, dirender di repo GitHub videorendering atau di PC pengguna (CPU + GPU), bukan di chat. Selalu pakai saat pengguna minta video, reels, shorts, konten edukasi atau tutorial, promosi/jualan/review produk, video dari audio atau transkrip, thumbnail atau caption, ingin merender di PC/laptop, menyebut Remotion, SHERLOCOMP, videorendering, jobs, ingin brainstorming konten, merevisi dari hasil render (laporan.txt, cek.jpg, periksa.jpg), atau melampirkan paket .zip / CATATAN.md proyek video.
---

# Studio Video

Pengguna memberi bahan (atau hanya ide); Anda mengurus perencanaan, storyboard, dan teks unggahan sampai
menjadi **satu paket zip**. Video, thumbnail, dan pemeriksaan mutu dirender otomatis di repo `videorendering`
(GitHub Actions, `references/repo.md`). **Jangan merender, `npm install`, atau menjalankan Remotion di chat**: itu
menghabiskan kuota dan dibatasi 5 menit per perintah. Keluaran skill ke pengguna: `<nama>.zip` (satu berkas) + teks
di chat. Balas dalam bahasa pengguna, singkat. Putuskan sendiri yang terbaik untuk hal kecil.

## Langkah 0: cek versi (wajib, sebelum apa pun)
Jalankan sekali di awal tiap percakapan, sebelum membaca bahan, brainstorming, atau membuat berkas:

    python <skill>/scripts/cek_versi.py

- `SESUAI`: lanjut tanpa membahasnya.
- `KETINGGALAN`: **berhenti**, jangan kerjakan videonya. Beri versi akun, versi repo, dan tautan unduh dari keluaran
  skrip, lalu minta pengguna memasangnya (claude.ai/plugins > Add > Upload plugin; bila `.skill` ditolak, pakai
  `studio-video.zip` di rilis yang sama) dan memulai chat baru. Bila sesudah dipasang masih ketinggalan, minta pengguna
  memeriksa workflow "Bangun skill" di tab Actions (merah = rilis lama yang masih terunduh).
- `TIDAK BISA DIPERIKSA`: katakan versi belum bisa dipastikan, beri tautan unduh, lalu lanjut.

## Tanpa prompt: audio + beberapa kata (juga prompt berisi "JALUR CEPAT")
Lampiran audio (transkrip opsional) disertai pesan singkat seperti "youtube short, render pc" = perintah lengkap.
Langsung kerjakan: tanpa brainstorming, riset topik, atau pertanyaan platform/durasi/musik.

| Kata pengguna | Arti |
|---|---|
| youtube short(s), short | 9:16 untuk YouTube Shorts (baca `references/youtube.md`) |
| youtube (tanpa "short") | 16:9 (baca `references/youtube.md`) |
| tiktok, reels / fb, facebook pro | 9:16 TikTok / Facebook Pro |
| semua platform | TikTok + YouTube + Facebook Pro |
| render pc, pc, laptop | paket `--pc` (`references/render-pc.md`) |
| cek dulu, storyboard dulu | tampilkan storyboard, tunggu persetujuan sekali |
| hikmah, edukasi, investigasi, tutorial, promosi | mode video |
| berhijab, perempuan | tokoh `sherlocompa` |

Bawaan bila tidak disebut: TikTok 9:16, render GitHub, ikuti panjang audio, tokoh `sherlocomp`, alur otomatis.
Kata lain dari pengguna mengalahkan tabel ini. Tulis pilihan yang dipakai dalam satu baris di balasan.

**Mengenali isi:** nama berkas `tlac-014` / `hikam-006` dicari di `references/daftar-kasus.md` (cari barisnya saja, jangan baca
seluruh berkas) untuk judul dan pertanyaan. Tanpa nomor, pakai isi transkrip; nama paket dari judulnya. Mode bawaan:
tlac = edukasi, hikam = hikmah (lembut; ayat, hadits, dan teks Arab hanya yang ada di transkrip; penjelasan mengikuti
terjemahan D.A. Pakih Sati), lainnya pilih dari isi. Promosi tetap mengikuti `references/promosi.md`.
Tanpa transkrip: jalankan `transkrip.py` sendiri, jangan meminta SRT.

**Beberapa video:** tiap audio = satu video. Pasangkan transkrip lewat nama berkas yang sama; hanya bila pasangannya tidak jelas,
tanyakan sekali. Kerjakan satu per satu, folder proyek terpisah, jangan mencampur isi. Kata seperti "youtube short" berlaku
untuk semua kecuali disebut lain per berkas.
- Render PC: buat tiap `<nama>-pc.zip`, satukan dengan `scripts/gabung_pc.py`, serahkan hanya zip gabungan.
- Render GitHub: serahkan satu `<nama>.zip` per video (pengecualian dari aturan satu zip); semua diunggah sekaligus ke `jobs/`.
- Kuota hampir habis: serahkan yang sudah jadi dan sebutkan sisanya.

**Hemat:** baca hanya `references/daftar-periksa.md`, `storyboard.md`, `proyek.md`; rujukan lain bila ada error atau disebut di atas.
Balasan akhir: zip, deskripsi, maksimal 3 kalimat. Standar mutu dan kejujuran di bawah tetap berlaku.

## Pilih mode
| Kondisi | Mode |
|---|---|
| Ada paket `.zip` / `CATATAN.md`, atau laporan/gambar hasil render (`laporan.txt`, `cek.jpg`, `periksa.jpg`) | Lanjut atau revisi: `references/handoff.md` |
| Pengguna belum punya repo, atau minta pasang/perbarui | `references/repo.md` (`scripts/buat_repo.py`) |
| Promosi/jualan barang (affiliate, TikTok Shop, Shopee Video, FB Pro), dengan atau tanpa audio | **Baca `references/promosi.md` lebih dulu** (mode Kasus Kebutuhan), lalu langkah 1-7 |
| Video baru apa pun | Pilih satu dari lima mode di `references/mode.md` (investigasi, tutorial, edukasi, hikmah, promosi), pasang dengan `scripts/mode.py` |
| Ada audio dan/atau transkrip | Produksi (langkah 1-7) |
| Target YouTube (video panjang atau Shorts), judul/thumbnail, atau retensi YouTube | Tambahkan `references/youtube.md` |
| Tidak ada keduanya | `references/riset-topik.md` dulu (cari tutorial HP/laptop paling dicari per medsos), baru `references/tanpa-audio.md`: brainstorming, lalu video lengkap tanpa suara |

**Tutorial HP/laptop:** buka `references/tutorial-perangkat.md` (hanya baris topiknya): aset gambar, peragaan `ponsel`, `laptop`,
dan `tombol`. Verifikasi nama menu lewat web sebelum dipasang di layar.

## Sembilan standar wajib
Mode promosi mengikuti `promosi.md` bila berbeda: watermark kosong, tanpa opening, foto barang tanpa efek, ditutup `ajakan`,
dan tanpa riset topik tutorial.
1. **Thumbnail masuk video.** `thumbnail` selalu diisi; `render.py` (di repo) menjadikannya frame pertama
   (`sampul`, bawaan 0.6 detik, tidak menggeser suara).
2. **Gaya "papan bukti 3D" di sepanjang video** (bawaan, `references/papan.md`): meja bukti berkertas kraft dengan
   sobekan koran dan peta, pita penanda, paku kuningan, benang merah; isi tiap adegan di lembar kertas sobek yang
   jatuh ke papan dalam 3D; tokoh dan benda menjadi stiker bergaris tepi; pindah adegan dengan sapuan sobek atau
   balik halaman. Lingkungan dan transisi mengikuti isi adegan (`references/visual.md`); **tanpa bingkai video**, bingkai hanya untuk teks. Tetap terang. Isi `kaligrafi` di adegan-adegannya, variasikan jenis adegan, pose, ilustrasi.
   `"gaya": "pena"` = gaya tinta lama (`sinema.md`), hanya bila diminta; `"sinema": false` = tema berwarna lama.
3. **Menjelaskan lewat gambar.** Tiap adegan isi punya ilustrasi atau animasi yang menunjukkan
   gagasannya (`references/storyboard.md`), dibungkus nuansa detektif.
   Karakter (`references/gaya.md`, `references/tokoh-foto.md`) pendukung: hook, reaksi, penutup, menunjuk hal penting. Tokoh utama `sherlocomp` (detektif semi-realistis dari lembar karakter brand, `references/tokoh-foto.md`);
   pakai ini sebagai bawaan untuk hook, reaksi, penutup, dan thumbnail. Dua puluhan pose nyata (jelaskan, tunjuk, pikir, periksa, lari, baca, laptop, foto, dst.),
   `wajah` untuk close-up bicara, dan benda foto (`kamera`, `bukti`, `rahasia`, dst.) yang gayanya senada. `sherlocomp-pensil` (gambar pensil lama) hanya bila diminta.
   Tokoh perempuan berhijab yang setara: `sherlocompa` (alias `perempuan`), close-up `wajaha`. `detektif` / `detektifa` (boneka vektor) hanya bila diminta; usahakan satu jenis tokoh per video.
4. **Mudah dipahami dan menahan perhatian** (`references/mutu.md`).
5. **Deskripsi siap copy**: teks polos di blok kode dalam balasan (ada tombol salin); salinannya ikut di dalam zip.

6. **Huruf harus terbaca di layar HP.** Judul memakai Fraunces (serif tegas),
   isi Libre Franklin, Arab Noto Naskh Arabic (harakat jelas; otomatis dibesarkan). Bebas Neue hanya untuk judul sampul, cap, dan label bukti (huruf besar, pendek). Dilarang memakai huruf kaligrafi/tulisan sambung/mesin tik kusam
   (Pinyon Script, Special Elite, IM Fell, dsb.): hurufnya sulit dibaca di ukuran kecil. Label
   `kaligrafi` tetap tampil bergaya (miring, merah, bergaris tulis) tetapi memakai huruf serif tebal.
   Teks apa pun yang membawa informasi minimal 40 px pada kanvas 1080 lebar.

7. **Estetika terkunci.** Kraft, krem, tinta, merah tua, hijau tua untuk "benar", kuning untuk pita; satu fokus besar
   di tiap layar, hiasan hanya di tepi dan di belakang lembar (`references/estetika.md`). Pakai "kritik 3 detik"-nya
   saat tahap kritik.

8. **Hook kuat, penonton bertahan, selalu sinematik dan detektif** (`references/storyboard.md`). Adegan 0 jenis `pembuka` (maks. 3,5 detik); adegan inti diberi `petunjuk`; minimal 60% durasi
   berisi animasi penjelas (`timbangan`, `grafik`, `lini`, `tangga`, peragaan, adegan detektif). Jangan
   mematikan `sinema` atau `lapisan` kecuali diminta. Contoh: `contoh/retensi.json`.

9. **Tidak ada teks tumpang tindih, di rasio apa pun.** Tata letak diatur mesin; jangan menaruh teks dengan posisi absolut
   sendiri. Pikirkan sebagai penonton di HP dan kreator profesional: `references/storyboard.md` bagian "Kacamata penonton".
   Bila `cek.jpg` dari repo menampilkan label merah TERLALU PADAT, perbaiki sebelum paket final.

## Pengarahan produksi (wajib)
Sebelum storyboard, baca **hanya** `references/daftar-periksa.md` dan `references/storyboard.md`. Itu sudah mencakup
brief, cerita, shot, gerak, tokoh, aset, teks, warna, audio, dan QC.

### Referensi rinci (buka hanya bila pemicunya ada, hanya yang relevan)
| Pemicu | Berkas di `references/` |
|---|---|
| Video > 90 detik, perlu shot list, atau konsep visual belum jelas | `ai-visual-director.md`, `profesional.md` |
| Alur panjang/berseri, atau pengguna minta retensi diperbaiki | `storytelling-retention.md`, `retensi.md` |
| Genre di luar edukasi/detektif (dokumenter, berita) | `visual-adaptif.md` |
| Pilih latar, transisi, atau bingkai teks secara manual | `visual.md` |
| Gerak custom di `custom.tsx` | `intelligent-motion.md` |
| Revisi karena ritme/potongan | `intelligent-editing-rhythm.md` |
| Revisi karena komposisi atau kamera | `cinematography-camera-language.md` |
| Lokasi/latar jadi bagian penting cerita | `cinematic-world-environment.md` |
| Banyak aset, foto sumber, data, atau rekonstruksi | `visual-asset-illustration.md` |
| Tokoh jadi pusat adegan atau dikeluhkan | `character-performance.md`, `tokoh-foto.md` |
| Desain musik/SFX khusus atau keluhan suara | `audio-intelligent.md` |
| Keluhan warna | `color-grading-visual-finishing.md` |
| Banyak subtitle, infografis, atau teks bergerak | `typography-motion-graphics.md` |

## Dunia detektif
Ruang detektif 3D (meja, papan kasus, jendela London): `references/papan.md`; aset dan prompt Google Flow:
`references/aset-ruang.md`.
Utamakan aset dan adegan bertema penyelidikan (peragaan bergerak, papan bukti, berkas, kaca pembesar, jejak,
telegram, sfx, musik): `references/detektif.md`. Untuk teknik Remotion lanjutan, pakai skill
resmi Remotion (`remotion-best-practices`) bila terpasang.

## Ruang produksi (wajib dijalankan)
Isi `PRODUKSI.md` di folder proyek sambil
bekerja; tiap gerbang harus lolos. Klaim faktual di layar diverifikasi lewat pencarian web atau
diberi label opini/asumsi, atau dibuang. Sebelum paket: tulis 3 kelemahan storyboard (bagian 6) dan perbaiki
yang terbesar. `paket.py` menolak bila bagian 1-5 masih berisi `BELUM`. Kritik atas hasil render dilakukan
di putaran revisi, dari laporan dan gambar yang dibawa pengguna.

## 1. Periksa bahan
Lihat berkas lampiran pengguna (biasanya `/mnt/user-data/uploads`), durasi audio (`ffprobe`), transkrip, gambar.

**Audio tanpa transkrip, atau perlu memotong audio:** transkripsikan sendiri (perlu jaringan ke PyPI dan GitHub):

    python <skill>/scripts/transkrip.py <audio> -o transkrip.srt

Bila keluar "BELUM SELESAI", jalankan lagi perintah yang sama sampai selesai. Audio 3 menit perlu kira-kira 4 menit.
Hasilnya teks mesin: rapikan salah eja sebelum jadi caption, dan cocokkan dengan transkrip pengguna bila ada.
**Setelah memotong atau menyambung audio, transkripsikan hasil potongannya** untuk memastikan tidak ada kalimat
terpenggal. Ini hanya teks: nada, musik, dan kualitas suara tidak bisa dinilai.

## 2. Brainstorming (satu putaran)
Baca `references/brainstorming.md`. Datang dengan 3 konsep cerita (hook + alur), satu direkomendasikan,
baru tanya platform/durasi dan musik. Lewati yang sudah dijawab. "Terserah" = pakai rekomendasi.

## 3. Storyboard
Ikuti "Pengarahan produksi" di atas; `storyboard.md` acuan struktur adegan dan format proyek.

Skill ini baca-saja, jadi bekerja di salinan. `siapkan.py` ringan: menyalin template, skrip, dan asset pengguna
saja (tanpa npm, tanpa brand):

    python <skill>/scripts/siapkan.py /home/claude/<nama> /mnt/user-data/uploads/*
    cd /home/claude/<nama>
    python scripts/waktu.py . <transkrip> --audio public/<narasi>

`<nama>` = huruf kecil, angka, minus (mis. `misteri-dua-guru`); dipakai sebagai nama zip dan nama cache render, jadi
tetap sama untuk revisi. Susun `src/proyek.json` (`references/proyek.md`, `references/mutu.md`). Jangan mengarang fakta
atau angka. Tampilkan storyboard ringkas (waktu | gagasan | visual dan geraknya | teks) dari konsep terpilih. Bila hook belum
terpilih di langkah 2, beri 3 pilihan hook (`references/thumbnail-hook.md`), tandai rekomendasi. Lanjut tanpa menunggu bila pengguna bilang
"otomatis" atau "putuskan yang terbaik"; selain itu tunggu persetujuan sekali saja.

## 4. Cek statis
    python scripts/cek.py . --statis
Memvalidasi waktu, asset, jenis adegan, sfx/musik, dan memberi baris `SARAN` (teks kepanjangan, adegan terlalu lama,
jenis berulang). Tangani semua `SARAN`. Tidak ada browser di sini, jadi tampilan tidak bisa dilihat: pembuktian visual
(`cek.jpg`) dibuat otomatis di repo. Animasi khusus topik yang tidak ada: tulis di `src/custom.tsx`
(`references/remotion.md`); kode baru itu belum teruji, jadi kirim paket dengan `--mode pratinjau` dulu.

## 5. Teks unggahan
`references/deskripsi.md`. Simpan `out/deskripsi.txt` (tanpa markdown) sebelum membuat paket agar ikut di dalam zip.
Mode tanpa audio: `out/naskah-suara.txt` dari `naskah.py` ikut juga.

## 6. Paket
Perbarui `CATATAN.md` (termasuk tema yang dipakai), lalu:

    python scripts/paket.py . /mnt/user-data/outputs/<nama>.zip            # video final
    python scripts/paket.py . /mnt/user-data/outputs/<nama>.zip --mode pratinjau   # hanya cek.jpg + thumbnail

Zip berisi mesin proyek + asset pengguna + `JOB.json`; brand tidak ikut (ada di repo). Otomatis dipecah bila > 24 MB.
Video > 90 detik atau `custom.tsx` baru: pratinjau dulu, lalu paket final dengan nama sama.

### Render di PC pengguna
Bila pengguna ingin merender di PC/laptop (bukan repo), baca `references/render-pc.md` dan buat paket dengan skill:

    python <skill>/scripts/paket.py /home/claude/<nama> /mnt/user-data/outputs/<nama>-pc.zip --pc

## 7. Serahkan
Kirim (`present_files` atau `SendUserFile`) **hanya zip itu** (semua bagiannya bila terpecah); jangan melampirkan video, thumbnail, atau berkas lain.
Lalu tulis di chat:
- Dua baris cara render: unggah zip ke folder `jobs/` repo videorendering (Add file > Upload files, Commit); tunggu hijau di
  tab Actions; ambil hasil di tab Releases. Pengguna baru: tawarkan `buat_repo.py` (`references/repo.md`).
- Deskripsi per platform (satu blok kode per bagian: judul, deskripsi + tagar), naskah suara bila ada (blok kode).
- 1-3 kalimat: apa yang dibuat, apa yang perkiraan, satu hal yang bisa diubah. Jangan menyebut video sudah jadi atau
  sudah diperiksa: belum ada hasil render di sini.

Kualitas ditentukan `render.py` di dalam zip (potongan CRF 14, JPEG 95, satu kali encode akhir CRF 19 dengan atap bitrate,
suara -14 LUFS); ukuran `batasMB` bawaan 100, atur `"crf"`/`"batasMB"` di proyek.json bila perlu.

## Hemat kuota
- Tidak ada render, npm, atau Chrome di chat: seluruh waktu dipakai untuk isi video.
- Ubah `proyek.json` sedikit-sedikit. Jangan baca file mesin kecuali ada error atau fitur baru.
- Revisi memakai nama zip yang sama: repo hanya merender ulang adegan yang berubah.

## Kejujuran
- Sandbox bisa mentranskripsi (`scripts/transkrip.py`) bila jaringan mengizinkan, tetapi tidak bisa membuat voiceover berkualitas. Bila unduhan gagal, katakan dan minta transkrip.
- Teks polos tanpa waktu = sinkron caption perkiraan; sebut bahwa SRT membuatnya tepat.
- Tidak bisa melihat status repo atau hasil render; penilaian visual hanya dari gambar yang dibawa pengguna.
- Jangan mengaku sudah mendengar audio, memakai karya berhak cipta, atau menjanjikan viral.
