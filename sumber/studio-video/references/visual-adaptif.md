# Adaptive Professional Visual Engine

Tujuan: memilih bahasa visual yang tepat untuk materi, audiens, dan platform tanpa merusak identitas SHERLOCOMP atau memaksa semua video memakai gaya yang sama. Dokumen ini adalah lapisan keputusan kreatif; bukan perubahan API, schema `proyek.json`, komponen Remotion, atau mesin render.

## 1. Urutan prioritas (anti-bentrok)

Jika dua arahan bertentangan, gunakan urutan berikut:
1. Instruksi eksplisit pengguna untuk proyek ini.
2. Kebenaran sumber, keselamatan, privasi, dan integritas editorial.
3. Kebutuhan platform, rasio, durasi, dan aksesibilitas.
4. Kebutuhan genre dan emosi cerita.
5. Identitas visual SHERLOCOMP dan estetika bawaan skill.
6. Preferensi dekoratif atau eksperimen visual.

Jangan mengubah schema atau nama properti hanya untuk menerapkan gaya. Jika kemampuan visual yang diminta tidak didukung mesin, pilih padanan yang benar-benar dapat dibuat dan catat keterbatasannya. Jangan mengklaim lensa, kamera, 3D, footage, atau efek fisik yang sebenarnya hanya simulasi grafis.

## 2. Pilih satu profil utama

Pilih satu profil utama dan maksimal satu aksen pendukung. Jangan mencampur semua profil.

| Jenis materi | Profil utama | Bahasa visual | Ritme |
|---|---|---|---|
| Dokumenter | Cinematic documentary | establishing, detail faktual, peta, arsip berlabel, grafik bersumber | tenang-terarah, babak jelas |
| Edukasi | Premium educational | analogi, diagram, demonstrasi, perbandingan, contoh konkret | progresif, jeda untuk memahami |
| Investigasi/kasus | Investigative storytelling | kronologi, papan bukti, dokumen, close-up petunjuk, rekonstruksi berlabel | misteri terukur, reveal berbasis bukti |
| Tutorial aplikasi/perangkat | Product demonstration | UI akurat, screen focus, close-up langkah, hasil sebelum/sesudah | langsung, berurutan, dapat diikuti |
| Promosi/iklan | Commercial showcase | hero shot, detail produk, manfaat terbukti, demonstrasi penggunaan | padat, elegan, CTA tunggal |
| Narasi/cerita | Cinematic narrative | blocking karakter, establishing, reaction, insert, motif visual | kurva emosi, setup-payoff |
| Berita/penjelasan aktual | Editorial explainer | headline kontekstual, timeline, peta/grafik bersumber, label ketidakpastian | cepat tetapi tidak sensasional |

Aksen pendukung hanya memperkaya, bukan mengganti profil utama. Contoh: edukasi dengan aksen investigasi; dokumenter dengan aksen naratif.

## 3. Identitas SHERLOCOMP tetap konsisten

- Estetika kertas terang, tinta, merah tua, hijau tua, tipografi, tekstur, dan aset brand tetap mengikuti `SKILL.md`, `estetika.md`, dan `gaya.md`.
- Nuansa detektif menjadi perangkat editorial (mengamati, membandingkan, menemukan, menyimpulkan), bukan kewajiban menampilkan papan bukti di setiap adegan.
- Karakter Sherlocomp berfungsi sebagai host, pemandu, saksi visual, atau reaction shot. Jangan menaruh karakter pada setiap shot jika mengurangi fokus materi.
- Untuk tutorial, UI/produk harus menjadi fokus utama; karakter cukup membuka, memberi reaksi, atau merangkum.
- Untuk promosi produk, produk tetap hero; jangan menutupi bentuk, label, atau detail penting dengan dekorasi brand.
- Untuk topik sensitif/berita, visual detektif tidak boleh mengubah dugaan menjadi kesan fakta atau membuat rekonstruksi tampak seperti dokumentasi asli.

Untuk promosi barang, ikuti `promosi.md`.

## 4. Rencana visual sebelum storyboard

Isi keputusan berikut secara ringkas di `PRODUKSI.md` bagian konsep/storyboard atau catatan proyek. Jangan menambah file wajib baru.

- Profil utama:
- Aksen pendukung (opsional):
- Audiens dan platform:
- Emosi dominan dan perubahan emosi:
- Motif visual berulang (maksimal 2):
- Hal yang harus selalu terlihat/terbaca:
- Hal yang harus dihindari:

Untuk video pendek sederhana, cukup tulis satu baris profil dan satu baris alasan. Untuk video panjang/kompleks, uraikan per babak.

## 5. Grammar shot dan coverage

Pilih shot karena fungsi, bukan untuk memenuhi kuota variasi.
- Establishing/wide: orientasi tempat, situasi, atau keseluruhan sistem.
- Medium: interaksi, demonstrasi, dan gerak karakter.
- Close-up: ekspresi, keputusan, atau detail penting.
- Insert/detail: bukti, tombol UI, tulisan, objek, atau angka.
- POV/over-shoulder: pengalaman melihat/melakukan sesuatu.
- Top-down: susunan, proses, peta meja, atau perbandingan.

Untuk adegan penting, rencanakan setup → aksi/perubahan → payoff. Gunakan variasi ukuran shot jika membantu pemahaman. Jangan membuat shot palsu yang hanya memperbesar gambar tanpa menambah informasi. Simulasi kamera harus halus, berbasis frame, dan tidak memotong teks/wajah.

## 6. Visual hierarchy dan desain layar

Setiap layar memiliki satu fokus utama, satu lapisan pendukung, dan dekorasi seperlunya. Terapkan aturan yang sudah ada di `estetika.md`, `storyboard.md`, dan tata letak mesin.
- Informasi utama paling kontras dan paling mudah dibaca.
- Teks singkat; detail panjang pindahkan ke narasi atau pecah menjadi beberapa shot.
- Sisakan ruang aman untuk caption dan antarmuka platform.
- Jangan menempatkan teks dengan koordinat absolut jika mesin menyediakan tata letak otomatis.
- Jangan membuat variasi rasio dengan sekadar memotong komposisi; susun ulang fokus secara native sesuai dukungan mesin.

## 7. Audio mengikuti profil visual

Pertahankan urutan prioritas audio dan standar mixing di `profesional.md`. Pilih satu motif musik utama dan variasikan intensitas/segmen bila perlu. SFX hanya saat ada sumber, aksi, atau fungsi dramatik. Jangan menambah layer audio baru jika tidak ada aset atau kemampuan yang mendukung. Periksa transisi musik dan ekor suara agar tidak terpotong kasar.

## 8. Adaptasi lintas platform

Jangan menganggap satu ekspor cocok untuk semua platform. Utamakan format yang diminta. Jika pengguna meminta beberapa platform, buat komposisi/versi terpisah hanya jika mesin dan paket mendukungnya; jangan mengubah schema untuk memaksakan multi-output. Periksa safe area, caption, ukuran teks, durasi, thumbnail, dan CTA untuk masing-masing target.

## 9. Checklist keputusan dan QC tambahan

Sebelum paket, jawab:
1. Apakah profil visual cocok dengan jenis materi dan audiens?
2. Apakah gaya SHERLOCOMP hadir tanpa mengganggu kejelasan?
3. Apakah setiap shot punya fungsi dan fokus?
4. Apakah UI, produk, bukti, atau grafik tampil akurat?
5. Apakah variasi shot, gerak, dan transisi punya motivasi?
6. Apakah komposisi aman pada rasio dan layar ponsel yang diminta?
7. Apakah audio mendukung emosi tanpa menutupi narasi?

Jika jawaban tidak, sederhanakan atau revisi. Jangan menambah efek untuk menutupi masalah konsep. Catat keterbatasan yang belum dapat diperiksa; jangan menyatakan QC visual/audio final tanpa melihat/mendengar hasil render.

## 10. Contoh keputusan

- Video tutorial fitur ponsel: `Product demonstration` + aksen `Premium educational`; fokus UI dan langkah, bukan papan bukti.
- Analisis kasus: `Investigative storytelling`; timeline dan dokumen harus bersumber/berlabel, karakter menjadi pemandu.
- Video materi pelajaran: `Premium educational` + aksen `Cinematic documentary`; diagram dan analogi memimpin.
- Video produk: `Commercial showcase`; produk menjadi hero, klaim manfaat harus terbukti.
- Kisah tokoh: `Cinematic narrative`; blocking, reaction, dan motif visual lebih penting daripada efek transisi.
