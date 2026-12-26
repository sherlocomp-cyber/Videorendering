# Gaya tinta lama (`"gaya": "pena"`)
Bukan bawaan lagi; bawaannya `papan.md`.
Rujukannya end kredit Sherlock Holmes (2009, Prologue Films): freeze frame yang berubah menjadi
ilustrasi tinta, tinta merembes, kertas terang, kaligrafi. Yang ditiru tekniknya; semua aset digambar
sendiri oleh `src/tinta.tsx`. Jangan memakai footage, musik, atau rupa aktor dari filmnya.

## Yang terjadi otomatis, di setiap adegan
1. Halaman kertas baru terbuka lewat rembesan tinta di atas adegan sebelumnya (16 frame). Kertasnya
   TERANG dan netral, warnanya sama dengan latar opening-3s (`#f0ede6`): jangan kembalikan ke krem/sepia
   kuning. Noda, butiran, dan vinyet sengaja tipis, dan lapisannya bertumpuk:
   jangan menambah lapisan gelap baru. Tidak ada layar gelap di hook maupun penutup. Gambar pena memakai nada abu hangat, bukan sepia.
2. Isi adegan bergerak dengan dorongan kamera pelan.
3. Di ujung adegan gambar membeku (~22% durasi, maks. 1.1 detik; `tebak` 0.45 detik), ada kilat,
   cipratan tinta, lalu merembes menjadi gambar pena abu hangat yang terang. Berlaku juga untuk foto dan video pengguna.
4. Di atas semuanya: debu, goresan film, kedip proyektor, vinyet sangat tipis. Adegan terakhir tetap terang agar ajakan terbaca.
Thumbnail ikut memakai kertas terang yang sama dan huruf Playfair Display.

## Yang diatur di proyek.json
- `kaligrafi`: label merah yang tergores di atas layar, seperti nama di end kredit. Hurufnya serif miring
  tebal (Playfair Display), sengaja BUKAN huruf sambung agar terbaca jelas di HP.
  1-4 kata bernada cerita: "Kasus pertama", "Para tersangka", "Barang bukti", "Deduksi", "Tamat".
  Isi di sebagian besar adegan. Jangan menaruh informasi penting di sini.
- `beku`: lama freeze dalam detik. `0` untuk adegan yang geraknya harus terlihat sampai habis
  (demo layar, video pengguna yang penting); 1.5-2 untuk klimaks atau penutup.
- `"sinema": false` di tingkat proyek: kembali ke tema lama. `"tekstur": false`: tanpa debu/goresan.
  `"bingkai": true`: bilah hitam sinema atas-bawah (bawaan mati).
- `warna` tetap bisa menimpa palet (mis. `{"aksen": "#6e120c"}`).

## Menyutradarai
- Freeze memakan ujung adegan: informasi terakhir harus sudah muncul sebelumnya. Bila teks atau
  jawaban baru tampil di detik akhir, perpanjang adegannya atau kecilkan `beku`.
- Irama dramatis: adegan 3.5-6 detik. Di bawah 2.5 detik rembesan dan freeze terasa terburu-buru.
- Suara yang cocok: `"musik": "otomatis"`, `hening` sebelum jawaban, sfx `stempel`/`kertas`.
- Cek gerak, bukan hanya cek.jpg (cek.jpg diambil sebelum freeze): setelah render lihat periksa.jpg.
- Render 2-3x lebih lama dari gaya lama; di repo dipotong per 10 detik dan hasilnya di-cache per nama paket, jadi revisi kecil cepat.

## Warna kertas (aturan tetap)
Latar semua adegan isi = warna opening (`#f0ede6`, netral terang). Bila perlu menggeser, ubah
`TEMA_SINEMA` dan gradasi `Kertas` di `template/src/tinta.tsx` bersama-sama, dan pastikan
`intro.latar` di proyek.json tetap `0xf0ede6` agar sambungan opening ke adegan pertama tidak
berubah warna. Teks tetap gelap (`#1d1a16`), kontras aman.
