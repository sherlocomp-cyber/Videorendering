# Storyboard: aturan inti (wajib dibaca, cukup berkas ini)
Rincian bila perlu: `sinema.md`, `penjelasan.md`, `retensi.md`, `estetika.md`, `detektif.md`, `produksi.md`, `gaya.md`, `tokoh-foto.md`, `proyek.md`.

## Hook dan struktur
- Adegan 0 = `pembuka`, maks. 3,5 dtk, teks maks. 7 kata, satu kata `sorot`, tanpa salam. Buat 3 pilihan (kontradiksi, tuduhan, taruhan, tebakan, hasil dulu); pilih yang paling spesifik.
- `sub` menyebut jumlah petunjuk; adegan inti diberi `petunjuk: 1..N`; yang paling mengejutkan terakhir, diawali satu kalimat pancingan.
- Alur: misteri, petunjuk, eliminasi, deduksi, vonis (hook, `kasus` sebagai adegan kedua, penyelidikan, papan bukti, sorot jawaban, TERPECAHKAN, ajakan). Video panjang: isi 3-5 poin, kesalahan umum, rangkuman.
- Penutup: jawaban singkat + satu ajakan spesifik; boleh menyambung ke hook. Janji hook dan thumbnail harus dibayar; jangan bocorkan jawaban di sana.
- Tanpa klaim atau angka tanpa sumber (cari di web, beri label opini, atau buang).

## Kacamata penonton (cek tiap adegan)
- 1 detik pertama: tanpa suara, di layar HP, penonton tahu "ini soal apa dan kenapa saya peduli". Hook menyebut masalah penonton, bukan nama materi.
- Satu layar satu hal untuk dibaca. `sub` hanya bila menambah informasi; jangan mengulang caption atau judul.
- Ada narasi = `caption.aktif: true` (banyak yang menonton tanpa suara). Saat caption aktif, teks adegan dibuat lebih pendek.
- Tokoh di hook, reaksi, penutup saja (maks. 60% adegan). Tanpa tokoh, isi tampil jauh lebih besar.
- Sekitar tiap 8-12 dtk beri alasan bertahan: pertanyaan, `tebak`, atau pancingan petunjuk berikutnya.
- Akhir: jawaban janji hook, lalu SATU ajakan.

## Menjelaskan lewat gambar
- Uji tiap adegan isi: teks ditutup, gambar dan geraknya masih menunjukkan gagasan itu? Bila tidak, ganti.
- Minimal 60% durasi berisi visual penjelas bergerak; jangan dua adegan teks berurutan; satu adegan satu gagasan.
- Gerak mengikuti urutan penjelasan. Peragaan diberi `beku` 0 atau kecil. Gambar benda yang dibicarakan (topi, pipa, lentera hanya bila bagian cerita).

`waktu.py` menandai tiap kalimat narasi dengan `-> jenis` sebagai usulan awal (kata kunci, bukan pemahaman makna): terima bila cocok, ganti bila tidak. Satu jenis bisa mencakup beberapa kalimat.

| gagasan | jenis (bidang) |
|---|---|
| menu di HP | `ponsel` (teks, layar[1-3]{judul, menu[1-4], ketuk}), 2 dtk/layar |
| siapa terhubung WiFi | `jaringan` (teks, butir[2-4], penyusup), 5-6 dtk |
| letak router, jangkauan sinyal | `sinyal` (salah = di lemari/pojok, benar = di tengah rumah), 4,5-6 dtk |
| kekuatan sandi | `sandi` (teks, lemah, kuat), 5-6 dtk |
| SMS/chat penipuan | `pindai` (teks, pengirim?, pesan maks. 20 kata, tanda[1-4] persis dari pesan, cap?), 6-7 dtk |
| dua pilihan | `timbangan` (kiri, kanan, berat) atau `banding` (salah, benar) |
| angka bersumber | `grafik` (data[{label,nilai}] 2-4; `tanpaAngka` wajib tulis "Ilustrasi") atau `angka` |
| urutan, kemajuan | `lini`, `tangga` (butir[2-4], tangga 1 kata), `jejak`, `langkah` |
| sebab-akibat, ciri | `papan` (butir[2-4]) |
| menebak, eliminasi | `tebak` (butir[2-3], jawaban, min. 5 dtk), `tersangka` (butir[2-4], pelaku) |
| kesimpulan | `deduksi` (butir[1-3], kesimpulan), `sorot` (rahasia 1-4 kata), `berkas` (nomor?, cap?) |
| pesan, kutipan | `telegram` (maks. 14 kata) |
| kesaksian bertentangan dengan bukti waktu | `jam` (teks, saksi{jam,label}, bukti{jam,label}), 6-7 dtk; jam hanya dari sumber atau contoh rekaan yang disebut |
| surat, pesan resmi, nota, pengumuman yang janggal | `dokumen` (teks, kop, baris[3-6], janggal[1-3]{baris, catatan}), 7-10 dtk; isi rekaan, jangan meniru lembaga atau orang nyata |
| perpindahan tempat, rute | `peta` (teks, titik[2-4]{label,x?,y?}), 5-7 dtk; denah ilustrasi, bukan geografi asli |
| benda khusus | animasi baru di `custom.tsx` (`remotion.md`) |

Peragaan: `teks` maks. 4 kata; nama menu sesuai perangkat asli (verifikasi, atau sebut "contoh tampilan"). Adegan detektif maks. 1x per jenis pada video pendek.

## Bahasa kamera (rujuk `profesional.md`)
Variasikan wide/establishing, medium, close-up, detail/insert, POV, over-shoulder, dan top-down sesuai fungsi.
Tiap shot harus punya fokus dan fungsi; gerak kamera harus termotivasi. Gunakan hard cut sebagai dasar.
Jaga arah pandang/gerak, posisi properti, arah cahaya, dan kesinambungan UI. Untuk video panjang/kompleks,
tambahkan shot list; video pendek cukup mencatat shot kunci.

Gaya papan menggerakkan kamera otomatis sesuai jenis adegan; timpa dengan `"kamera"`: dorong, tarik, geser, turun, orbit, fokus, diam.

## Irama

Sesudah `jam`, `peta`, atau `dokumen`, adegan berikutnya dibuka lewat lensa dari bukti tadi (transisi selam). Matikan dengan `"transisi": "biasa"` pada adegan yang baru masuk; paksa dengan `"selam"`. Bila lensa meleset dari bukti, isi `"fokus": [x, y]` (0-1) pada adegan sumber.
- Adegan 3,5-6 dtk (ganti visual 2-5 dtk video pendek, 4-10 dtk panjang). Waktu baca: 3 kata/dtk + 1. Setelah info kunci, tahan 1 dtk.
- Freeze memakan ujung adegan (~22%, maks. 1,1 dtk): info terakhir harus sudah muncul.
- `kaligrafi` 1-4 kata di sebagian besar adegan, bukan tempat info penting. Teks layar 2-7 kata bahasa sehari-hari.

## Tokoh
- Bawaan `sherlocomp` (perempuan: `sherlocompa`; close-up `wajah`/`wajaha`), satu jenis per video, hanya untuk hook, reaksi, penutup, menunjuk. Jangan ubah wajahnya; bukan foto orang.
- Pose: diam jelaskan tawar tunjuk ide pikir kaget senang jempol jalan lari jongkok periksa kaca baca tablet laptop foto teropong topi silang duduk renung langkah cemas belakang. Ekspresi `wajah`: netral serius teriak senang kedip pikir panik.
- `benda` dan `ilustrasi` jangan dipakai sekaligus. Jangan menggambarkan nabi, sahabat, atau tokoh suci.

## Estetika
- Palet papan bukti (`estetika.md`): kraft, krem, tinta `#1c1712`, merah tua `#a81f17`, hijau `#1f5c4d` hanya "benar". Teks putih hanya di atas merah/hijau.
- Huruf Fraunces / Libre Franklin / Noto Naskh Arabic; tanpa huruf sambung; info minimal 40 px.
- Satu fokus BESAR per layar (ilustrasi 360-480 px, judul 74-112 px). Wilayah kepala, isi, caption, dan tokoh diatur mesin (`src/tata.tsx`) per rasio dan tidak saling menimpa; isi yang kebesaran otomatis mengecil.
- Batas huruf per adegan: 9:16 140, 4:5 dan 16:9 130, 1:1 110. Label merah TERLALU PADAT di `cek.jpg` = ringkas atau pecah adegan itu.
- Di 1:1 tokoh disembunyikan pada peragaan dan diagram (`"paksaTokoh": true` untuk menampilkan).
- `custom.tsx` menempatkan isi sendiri: ambil wilayah dari `tata()` dan bungkus dengan `<Isi>`.
- Kartu = lembar berkas (garis tinta, bayangan keras, miring +-1 derajat). Tinta/cipratan hanya di tepi, tidak menimpa isi.

## Suara
`"musik": "otomatis"` (bawaan). `hening` sebelum jawaban besar. Maks. 1 `sfx` per adegan: kaca ketik stempel langkah jam ketuk kertas petunjuk terungkap. Narasi sudah bermusik: `"musik": null`. Peta emosi: `produksi.md`.

## Gerbang produksi (isi `PRODUKSI.md`; <= 60 dtk cukup ringkas)
Penonton, platform, satu pesan; sumber klaim; alasan menonton yang tidak generik; naskah (hook, pertanyaan, klimaks, ending); storyboard lolos uji relevansi; inventaris aset; audio; `cek.py . --statis` tanpa SARAN; 3 kelemahan di bagian 6, perbaiki yang terbesar.
Kritik 3 detik: fokus terlihat dalam 1 detik? ruang kosong tak sengaja? hiasan menimpa isi? kartu sekeluarga? warna di luar palet?
