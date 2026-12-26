# Format src/proyek.json
Waktu dalam detik terhadap narasi (opening ditambahkan sesudahnya, jangan dihitung).
Adegan harus bersambungan dari 0 sampai akhir narasi (+0.5-1 detik).

Kunci utama: judul, platform[], format (9:16|16:9|1:1|4:5), fps (30), tema, warna (opsional,
menimpa: latar, latar2, teks, aksen, judul, isi), watermark, narasi, musik, volumeMusik, intro,
caption {aktif, kataPerHalaman}, adegan[], thumbnail{}.
`narasi`, `musik`, `file`, `gambar` = nama file di `public/`.

| jenis | bidang |
|---|---|
| judul, penutup | teks, sorot?, sub?, file? |
| teks, kutipan | teks, sorot?, sub?, file? |
| daftar | teks, butir[] (maks. 4) |
| angka | nilai, awalan?, akhiran?, teks |
| gambar | file (gambar/video), teks?, pas?: "utuh" |
| custom | nama (lihat custom.tsx) |

thumbnail: karakter?, pose?, ilustrasi?, judul, sorot (kata yang diblok merah, pisahkan spasi), label?, gambar?, pas?: "penuh".

Aturan isi: teks layar adalah inti kalimat (2-7 kata), bukan salinan caption. Ganti visual tiap
2-5 detik pada video pendek, 4-10 detik pada video panjang. Selang-seling jenis adegan. Adegan
pertama langsung berisi hook. Video di adegan diputar tanpa suara.

Bidang tambahan: `motif`, `efek` (true), `sampul` (0.6), `sinema` (true), `gaya` (bawaan papan, lihat papan.md; `"pena"` = gaya tinta lama).
Semua adegan boleh: `kaligrafi` (1-4 kata), `label` dan `cap` (papan.md), `beku` (detik; hanya gaya pena).
`karakter`: "sherlocomp" (bawaan, lihat gaya.md) | "detektif" | "detektifa" | "duo".
Semua adegan boleh: karakter, pose, tampil ("dekat" bawaan: setengah badan keluar dari tepi bawah, tidak melayang | "penuh": seluruh badan, kaki menapak tanah), posisi (kiri|kanan), paksaTokoh, ilustrasi, vo, durasi (ilustrasi tidak untuk
`banding`/`daftar`/`gambar`). `gambar` tanpa karakter.
| jenis baru | bidang |
|---|---|
| langkah | nomor, dari?, teks, sub?, file? (screenshot) |
| banding | teks, salah, benar |


Adegan hidup: pembuka (teks, sorot?, sub?), timbangan, grafik, lini, tangga; bidang di retensi.md.
Semua adegan: `petunjuk` (nomor urut), `denyut` (false = tanpa ketukan kamera). Proyek: `lapisan` (false = mati), `bingkai` (true = bilah hitam atas-bawah).
