# Estetika: standar visual (baca sebelum storyboard dan saat kritik)
Tujuannya satu karya yang rapi, hangat, dan mahal dilihat di layar HP: kertas terang, tinta hitam hangat,
satu warna aksen (merah tua `#8e1b12`), satu hijau tua `#2f5d46` hanya untuk "benar". Jangan menambah warna lain.

## Komposisi (9:16)
- Satu fokus per layar, dan fokus itu harus BESAR: ilustrasi 360-480 px (kanvas 1080), judul 74-112 px.
  Bila layar terasa kosong, perbesar fokusnya; jangan menambah hiasan.
- Zona aman: atas 10% (watermark, kaligrafi), bawah 20-24% (tombol aplikasi, caption). Isi di antaranya.
- Dengan karakter, isi duduk di 10%-60% tinggi layar; kepala karakter mulai sekitar 65%. Jangan menaruh
  isi di bawah itu.
- Adegan tanpa karakter (banding, daftar) boleh lebih lapang, tetapi kartu harus menempati setidaknya
  separuh tinggi isi. Tambahkan `ilustrasi`/`benda` bila tengah layar kosong.

## Bahasa bentuk
- Kartu = lembar berkas: `#fbfaf5`, garis tinta 3 px, bayangan keras bergeser (bukan blur), miring
  +-1 derajat berselang-seling. Nomor berupa stempel bundar merah tua. Sudut membulat kecil (10 px), bukan pil.
- Pemisah judul = garis tipis berhias wajik (`garis`), bukan batang merah tebal.
- Bingkai ganda + siku sudut merah tua (otomatis di `Kertas`). Jangan menambah bingkai lain.
- Judul memakai cetak timbul tipis (bayangan putih di bawah huruf); jangan memberi bayangan gelap.

## Tinta dan tekstur
- Cipratan hanya di tepi kiri/kanan (<= 6% lebar), kecil, 2 saat masuk dan 3 saat membeku. Tinta tidak
  boleh menyentuh teks, kartu, atau wajah. Bila menambah cipratan baru, tahan di zona tepi itu.
- Debu dan goresan film tetap halus; jangan dinaikkan agar "terasa tua": keterbacaan di HP lebih penting.

## Warna dan huruf
- Teks gelap `#1d1a16` di kertas terang, kontras >= 7:1. Teks putih hanya di atas merah tua atau hijau tua.
- Sorotan kata di thumbnail memakai aksen tema (merah tua), bukan merah terang.
- Terang adalah bawaan: ditonton di HP, sering di luar ruangan. Kertas harus tetap putih hangat sampai ke tepi;
  suasana detektif dibangun dari tinta, huruf, benda, dan suara, bukan dari menggelapkan layar. Adegan `custom.tsx`
  juga tanpa latar gelap; bayangan paling pekat alpha 0,3.
- Huruf tetap Playfair Display / Montserrat / Cairo (lihat standar 6 di SKILL.md).

## Kritik 3 detik (isi di PRODUKSI.md bagian 6; sebelum paket dari storyboard, di putaran revisi dari `cek.jpg` rilis)
Bayangkan atau lihat `cek.jpg` dalam ukuran kecil dan jawab: (1) mana fokusnya dalam 1 detik? (2) adakah ruang kosong yang
bukan sengaja? (3) adakah tinta/hiasan yang menimpa isi? (4) apakah semua kartu satu keluarga bentuk? (5) apakah
warna di luar palet? Perbaiki yang paling mengganggu, lalu kirim paket ulang.
