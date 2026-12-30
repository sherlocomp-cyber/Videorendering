# Dunia detektif (aset dan adegan)

Gaya Sherlock Holmes klasik. Tokoh utama `sherlocomp` adalah ilustrasi semi-realistis dari lembar karakter brand (`references/tokoh-foto.md`);
boneka vektor `detektif`/`detektifa` adalah cadangan. Keduanya ilustrasi, bukan foto orang sungguhan, jadi jangan menyebutnya fotorealistis. Pose `periksa` = mata diperbesar di kaca. Jangan meniru rupa aktor, poster, atau logo dari
film/serial/game Sherlock mana pun.

## Jenis adegan
| jenis | bidang | pakai untuk | sfx cocok |
|---|---|---|---|
| papan | teks, butir[2-4] | hubungan sebab-akibat, ciri-ciri (benang merah) | kertas |
| berkas | teks, sub?, nomor?, cap? | pembuka kasus atau kesimpulan (stempel) | stempel (sfxTunda = 50% durasi) |
| sorot | teks, rahasia (1-4 kata) | membuka jawaban dengan kaca pembesar | kaca |
| jejak | teks, butir[2-4] | alur langkah berurutan | langkah |
| telegram | teks (maks. 14 kata), ilustrasi? | pesan, kutipan, hook | ketik |
| kasus | nomor, teks, benda? | kartu judul seri (adegan kedua, sesudah `pembuka`) | terungkap |
| tersangka | teks, butir[2-4], pelaku (nomor urut) | eliminasi penyebab, pelaku dicap | kertas |
| tebak | teks, butir[2-3], jawaban | penonton ikut menebak, hitung mundur 3 detik (min. 5 dtk) | jam |
| deduksi | teks, butir[1-3], kesimpulan | petunjuk menjadi kesimpulan | petunjuk |

Semua boleh memakai `karakter` (isi otomatis bergeser memberi ruang). Selang-seling dengan adegan berkarakter; maksimal 1 kali per
jenis pada video pendek. `rahasia` tidak boleh menjadi satu-satunya pembawa info di awal adegan.

## Adegan peragaan (utamakan untuk tutorial HP/laptop/keamanan)
Menunjukkan kejadiannya, bukan menuliskannya. Semua boleh memakai `karakter`; `teks` maks. 4 kata agar
muat di atas alat. Tanpa freeze (gerak sampai akhir).

| jenis | bidang | yang bergerak | lama |
|---|---|---|---|
| ponsel | teks, layar[1-3]{judul, menu[1-4] (ideal 3, nama pendek), ketuk} | jari mengetuk menu, layar bergeser, centang | 2 dtk per layar |
| jaringan | teks, butir[2-4] perangkat, penyusup | paket data mengalir, penyusup ditandai lalu diputus | 5-6 dtk |
| sinyal | teks, salah, benar (khusus letak router) | router keluar dari lemari ke tengah rumah, gelombang melebar, batang sinyal penuh | 4,5-6 dtk |
| sandi | teks, lemah, kuat | sandi diketik, gembok bergetar, meter naik, gembok menutup | 5-6 dtk |
| pindai | teks, pengirim?, pesan, tanda[1-4], cap? | garis pindai, tanda bahaya disorot satu per satu, stempel | 6-7 dtk |

`ketuk` = nomor baris (mulai 1). `tanda` harus potongan yang persis ada di `pesan` (pesan maks. ~20 kata).
Nama menu harus sesuai perangkat aslinya (verifikasi lewat pencarian, atau sebut "contoh tampilan").
Contoh: `contoh/peragaan.json`. Gagasan lain yang tidak tercakup: buat di `src/custom.tsx` dengan pola
yang sama (satu objek, satu kejadian sebab-akibat).

## Latar hidup
Otomatis di semua adegan sinema: siluet kota, menara jam berputar, kabut hanyut, cahaya lampu, jejak
sepatu, debu. `"latar": false` pada adegan untuk mematikannya (mis. layar sudah padat).

## Benda foto (`kamera`, `bukti`, `rahasia`, `peta`, dst.): daftar di `references/tokoh-foto.md`; senada dengan tokoh foto.

## Benda berwarna (`benda`, di adegan teks/judul/penutup/kasus dan thumbnail)
kaca topi pipa lentera jamsaku segel berkas surat kunci gembok ponsel router buku (12 benda; lima
terakhir cocok untuk keamanan digital dan literasi). Warna bergradasi (emas, kulit, baja, lilin),
arsiran, jahitan, paku, kilau, dan bintang kilau berkala. Utamakan ini daripada ilustrasi garis untuk
adegan kunci. Benda baru: tambah ke `BENDA` di `aset.tsx` (kotak 0-200, pakai `E`/`C`/`B`, `Kilau`, `Paku`). Jangan pakai `benda` dan `ilustrasi` sekaligus.

## Musik dan suasana mengikuti cerita
Di ruang detektif 3D, bila `"suasana"` tidak diisi, terdengar gerimis dan detak jam (dibuat saat render). Matikan dengan
`"suasana": "hening"`.
`"musik"` / `"suasana"` di tingkat proyek adalah nilai awal. Ditulis pada sebuah adegan, berlaku
sampai diganti; `"hening"` mematikan. Suasana: `malam` `hujan` `perapian`
(volume: `volumeMusik`, `volumeSuasana`). Peta emosi: `references/produksi.md`.
Video tanpa narasi boleh dipaskan ke ketukan: `python scripts/ketukan.py .` (musik tingkat proyek).

## Latar
tema london (langit berbintang + bulan, atap bercerobong, jendela menyala, menara jam berdetak,
jalan batu, lampu gas, kabut) | hujan (london + hujan dan percikan) | meja (kayu, noda cangkir,
catatan berpaku). `"tekstur": false` mematikan butiran film.

## Cara berpikir sebelum menulis storyboard
1. **Penonton:** apa yang membuatnya berhenti menggulir di detik pertama, dan apa yang ia dapat di akhir?
2. **Detektif:** misteri → petunjuk → tersangka → eliminasi → deduksi → vonis. Jangan bocorkan
   jawaban di hook atau thumbnail.
3. **Editor:** tiap 3-6 detik ada kejadian baru; setelah jawaban, beri jeda 1 detik.
4. **Desainer:** satu fokus per layar, maksimal satu benda + satu tokoh, warna merah hanya untuk
   bukti/pelaku.
5. **Kreator:** nomor kasus berurutan supaya jadi seri; tutup dengan ajakan yang spesifik.

Contoh lengkap: `contoh/kasus.json` (salin ke `src/proyek.json`, ganti isinya; fakta wajib diverifikasi).

## Ilustrasi
topi pipa jejak lentera jamsaku surat berkas borgol kuncikuno lampujalan menarajam biola cangkir
(plus kaca, sidik, tanya, dan yang umum di gaya.md).

## Suara (semua sintesis asli, buat ulang: `python scripts/buat_audio.py`)
`"sfx": "..."` per adegan (+`sfxTunda` detik): kaca ketik stempel langkah jam ketuk kertas
petunjuk terungkap. Maksimal 1 sfx per adegan.
### Musik (bawaan menyala)
`"musik": "otomatis"` di tingkat proyek memilih skor per adegan:

| musik | rasa | otomatis dipakai di |
|---|---|---|
| `musik-misteri.mp3` | string gelap, cimbalom jarang | `pembuka`, `kasus` |
| `musik-investigasi.mp3` | ostinato cimbalom, pizzicato | isi (adegan lain) |
| `musik-tegang.mp3` | detak, nada rendah menekan | `tebak`, `sorot` |
| `musik-klimaks.mp3` | string penuh, tom, melodi | `deduksi`, `berkas`, `penutup` |

Bila pilihan otomatis tidak cocok dengan emosi adegan, tulis nama file di adegan itu; berlaku sampai
diganti, jadi tulis `"musik": "otomatis"` di adegan sesudahnya untuk kembali. `"hening"` mematikan:
satu jeda hening tepat sebelum jawaban besar sering lebih dramatis daripada musik apa pun.
Tanpa musik sama sekali (diminta, atau pengguna akan pakai lagu dari TikTok): `"musik": null`.
Narasi yang sudah mengandung musik: `null` juga, supaya tidak bertumpuk.
Lama, masih tersedia: baker-street, penyelidikan, kabut-london.
Komposisi asli, buat ulang dengan `python scripts/buat_musik.py`.

## Alur cerita "kasus"
hook (`pembuka`) → berkas "kasus" → jejak/langkah penyelidikan → papan bukti → sorot jawaban
→ berkas TERPECAHKAN → ajakan.
