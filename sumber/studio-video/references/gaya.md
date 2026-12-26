# Gaya (kunci "tema")
Bawaan: gaya papan bukti (`references/papan.md`), yang menimpa `tema` dan `motif`. Tema di bawah ini
baru berlaku bila proyek memakai `"sinema": false` (pengguna minta gaya lama, cerah, atau berwarna).

## Keluarga brand SHERLOCOMP (utamakan): mesin tik + emas, latar berbeda
| tema | rasa / motif | cocok untuk |
|---|---|---|
| kasus | kertas sketsa, benda bukti | tips, tutorial, teka-teki |
| malam | biru gelap, siluet London | misteri, keamanan, cerita |
| cetakbiru | biru teknik, kisi bergerak | cara kerja, teknologi |
| sandi | hijau gelap, angka biner jatuh | AI, data, siber |
| siang | CERAH: langit biru, matahari, awan, atap pastel, menara jam | tips ringan, edukasi, konten pagi |
| pastel | CERAH: krem + bentuk pastel melayang | anak-anak, topik santai |
| detektif | kertas polos (versi lama) | minimalis |

Rotasi: jangan pakai tema yang sama dengan video sebelumnya kecuali diminta atau seri.
`motif` bisa ditimpa: bukti | kota | kisi | biner | siang | pastel (london | hujan | meja untuk gelap).
Lain (hanya bila diminta atau topiknya jelas menuntut): islami, gelap, cerah, neon, minimal.
Video keagamaan: `islami` dengan `"motif":"bukti"` dimatikan (`""`), tokoh `sherlocomp` / `sherlocompa`.
Jangan menggambarkan nabi, sahabat, atau tokoh suci.

## Tokoh `sherlocomp` (bawaan)
Sejak v2.3.0: detektif semi-realistis dari lembar karakter brand (potongan WebP di `public/foto/`), lengkap dengan pose, wajah,
dan benda foto. Daftar pose, ekspresi, benda, dan cara menambah: `references/tokoh-foto.md`. Gambar pensil dari logo
masih ada sebagai `sherlocomp-pensil` (`src/sherlocompArt.ts`). Jangan mewarnai ulang atau mengubah wajahnya: ini identitas brand.
`tampil: "penuh"` kini bekerja untuk tokoh ini (badan penuh dengan bayangan di tanah). Gerak mulut saat bicara berirama acak, bukan lip-sync suara.
Tokoh perempuan berhijab yang setara: `sherlocompa` (close-up `wajaha`).

## Boneka vektor (cadangan, hanya bila diminta)
`detektif` (laki-laki) dan `detektifa` (detektif perempuan; nama lama `asisten` tetap
diterima), plus `duo` (keduanya). Boneka vektor bersendi (`src/karakter.tsx`), tanpa file gambar.
Karakter siswa (`murid`, `murida`) sudah dihapus. Pose: diam jelaskan tunjuk pikir kaget senang jalan lari
jongkok lentera periksa (`periksa` = kaca pembesar di depan mata, cocok untuk menyelidiki/memeriksa bukti). `"pose": ["pikir","tunjuk"]` berganti halus di tengah adegan. `jalan`/`lari`
sebagai pose pertama berarti masuk dari tepi layar. Bisa dipakai juga di adegan detektif
(tersangka, tebak, deduksi, dan lainnya); 3-4 baris isi masih muat di atasnya pada 9:16.
Pose baru: tambah satu baris di `POSE` (cukup posisi telapak, badan, kepala, wajah).
Gerak mulut bersifat acak-berirama, bukan lip-sync terhadap suara.

### Detail boneka vektor
Wajah berlapis gradasi, iris bercincin, hidung, bibir, bulu mata (detektifa); kancing manset, jepit dasi, bros, pena di saku, gesper; kerutan siku, jahitan, kilap rambut, kuku jari.

Jubah detektif berupa jaket kotak-kotak terbuka di depan dengan celana terlihat (bukan rok); kartu adegan detektif berbingkai tipis agar terbaca di latar cerah.

Tampilan tokoh: bawaan close-up setengah badan dari tepi bawah layar (`Potret`), supaya tidak tampak melayang; `"tampil":"penuh"` untuk seluruh badan dengan kaki di tanah. Thumbnail selalu close-up.

### Gaya garis boneka vektor
Garis tepi tipis dan hangat, mata kecil bergaya natural dengan kilau, senyum tipis bawaan, bayangan topi di dahi, kain kotak halus. Jaga tetap rapi: jangan menebalkan garis atau menambah warna jenuh.
Detektifa memakai setelan tartan hijau tua + rok anggur senada dengan detektif (pola `kotak` per tokoh) dan
membawa kaca pembesar di pose `diam`/`jongkok`/`periksa`, jadi jelas seorang detektif, bukan asisten.
