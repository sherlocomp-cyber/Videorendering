# Hook dan retensi (baca sebelum storyboard)

## Hook: adegan 0 selalu `pembuka`, maksimal 3,5 detik
Teks maksimal 7 kata, satu kata `sorot`. Buat 3 pilihan, pilih yang paling spesifik bagi penontonnya.

| pola | contoh bentuk |
|---|---|
| kontradiksi | "Belajar lama, tetap lupa?" |
| tuduhan | "Pencuri fokusmu ada di saku" |
| taruhan | "Salah satu dari ini merugikanmu" |
| tebakan | "Mana yang lebih kuat?" |
| hasil dulu | "Lihat akhirnya, lalu lacak sebabnya" |

Janji di hook harus dibayar di video. Jangan memakai klaim atau angka tanpa sumber.

## Struktur penahan
1. Hook membuka pertanyaan; `sub` menyebut jumlah petunjuk ("Ada 3 petunjuk.").
2. Tiap adegan inti diberi `petunjuk: 1..N` (pelacak di atas layar otomatis).
3. Petunjuk paling mengejutkan ditaruh terakhir, sebagai jawaban pertanyaan hook.
4. Sebelum petunjuk terakhir, satu kalimat pancingan ("Tapi ini yang sering terlewat").
5. Penutup: jawaban singkat + satu ajakan spesifik. Kalimat akhir boleh menyambung ke hook agar diputar ulang.

## Gagasan ke animasi
| gagasan | jenis | bidang |
|---|---|---|
| dua pilihan dibandingkan | `timbangan` | teks, kiri, kanan, berat ("kiri"/"kanan") |
| angka dari sumber | `grafik` | teks, data[{label,nilai}] 2-4, akhiran?, tanpaAngka? |
| urutan waktu / rute | `lini` | teks, butir[] 2-4 |
| kemajuan bertahap | `tangga` | teks, butir[] 2-4 (label pendek, 1 kata) |

Gabungkan dengan peragaan dan adegan detektif yang sudah ada (`detektif.md`, `penjelasan.md`). Jangan dua
adegan teks berurutan. `grafik` dengan `tanpaAngka` hanya perbandingan ilustratif: tulis "Ilustrasi" di teks.

## Otomatis di mesin
Sorot senter dan hantaman kata di hook, "ketukan" kamera tiap 2,4 detik (`denyut: false` mematikan per adegan),
cahaya lampu, debu (`lapisan: false` di proyek untuk mematikan; `bingkai: true` menambah bilah layar lebar).
`cek.py --statis` memberi SARAN retensi; tangani semuanya. Ini heuristik, bukan jaminan angka tontonan:
minta pengguna membawa grafik retensi dari TikTok Studio, lalu perbaiki detik tempat penonton pergi.
