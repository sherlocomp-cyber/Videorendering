# Penjelasan visual (inti video)
Ilustrasi dan animasi adalah cara menjelaskan; nuansa detektif adalah bungkusnya.

## Uji relevansi (tiap adegan isi)
Tutup teksnya: apakah gambar dan geraknya masih menunjukkan gagasan itu? Bila tidak, ganti.

## Pilih visual dari bentuk gagasan
| gagasan | visual | bungkus detektif |
|---|---|---|
| proses, langkah | custom `alur` atau `jejak` | rute penyelidikan |
| bagian-bagian, ciri | custom `bedah` | barang bukti di bawah kaca pembesar |
| sebab-akibat | `papan` | benang merah |
| salah vs benar | `banding` | tersangka vs bukti |
| memilih, menebak | `tebak`, `tersangka` | eliminasi |
| kesimpulan | `deduksi` | vonis |
| cara kerja benda khusus, perubahan, ukuran | animasi baru di `custom.tsx` (`remotion.md`) | kertas, tinta, garis pena |

Contoh: {"jenis":"custom","nama":"alur","teks":"Jejak air hujan","butir":["Menguap","Jadi awan","Turun hujan"],"durasi":6,"beku":0}

## Aturan
- Gambar benda yang dibicarakan. Topi, pipa, dan lentera hanya bila memang bagian cerita.
- Gerak mengikuti urutan penjelasan: muncul satu per satu saat disebut, yang dibahas disorot.
- Adegan berjalan pakai `"beku": 0` atau kecil, supaya freeze tidak memotong animasi.
- Karakter hanya untuk hook, reaksi, dan penutup, atau saat ia menunjuk hal yang dijelaskan.
- Minimal separuh durasi berisi visual penjelas, bukan sekadar teks atau tokoh.

## Peragaan bergerak (cek dulu sebelum memakai kartu teks)
Menu di HP -> `ponsel`; siapa terhubung ke WiFi -> `jaringan`; kekuatan sandi -> `sandi`; SMS/chat penipuan ->
`pindai` (bidang di detektif.md). Targetkan separuh atau lebih adegan isi berupa kejadian yang bergerak.
