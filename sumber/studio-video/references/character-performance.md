# Intelligent Character Performance Engine

Panduan pengarahan performa karakter untuk semua produksi Studio Video. Tujuannya membuat karakter terasa hadir dan punya maksud, tanpa mengubah identitas aset SHERLOCOMP atau berpura-pura memiliki animasi yang belum tersedia.

## 1. Prinsip utama

- Karakter adalah pemeran pendukung gagasan, bukan dekorasi yang wajib muncul di setiap adegan.
- Setiap kemunculan harus memiliki kata kerja/peran yang jelas: mengamati, menjelaskan, menunjuk, memeriksa, berpikir, bereaksi, atau menyimpulkan.
- Satu karakter per video sebagai bawaan agar identitas visual konsisten. Gunakan `sherlocomp` atau `sherlocompa` sesuai brief; jangan mencampur aset foto semi-realistis dengan boneka vektor kecuali pengguna meminta.
- Identitas wajah, pakaian, hijab, proporsi, warna, dan gaya aset brand tidak boleh diubah.
- Karakter tidak boleh menutupi informasi utama, diagram, bukti, caption, atau kontrol UI.
- Jangan menambahkan karakter hanya untuk memenuhi kuota. Acuan storyboard yang berlaku tetap membatasi kemunculan tokoh; karakter harus mendukung penjelasan.

## 2. Pilih peran karakter sebelum pose

Tentukan fungsi karakter dalam beat cerita:

| Peran | Fungsi untuk penonton | Arah pose yang tersedia |
|---|---|---|
| Host/pemandu | Membuka topik atau mengantar penonton | `jelaskan`, `tawar` |
| Investigator | Memeriksa petunjuk atau objek | `periksa`, `kaca`, `jongkok`, `foto` |
| Analyst | Menimbang informasi atau berpikir | `pikir`, `renung`, `baca`, `tablet`, `laptop` |
| Pointer | Mengarahkan mata ke satu elemen | `tunjuk`, `ide` |
| Reactor | Menunjukkan respons emosional yang relevan | `kaget`, `cemas`, `senang`, `jempol` |
| Mover | Masuk/keluar untuk transisi atau urgensi | `jalan`, `lari`, `langkah` |
| Witness/observer | Mengamati ruang atau situasi | `belakang`, `teropong`, `diam` |

Pilih satu peran dominan untuk satu kemunculan. Hindari pose yang tidak sesuai makna kalimat atau bukti.

## 3. Pilih aset berdasarkan kemampuan yang benar-benar tersedia

Gunakan nama karakter, pose, ekspresi, dan benda yang tercantum di `references/tokoh-foto.md` serta `references/gaya.md`.

- `sherlocomp` / `sherlocompa`: gunakan pose potongan yang tersedia; cek mode `dekat` atau `penuh` sesuai komposisi.
- `wajah` / `wajaha`: untuk close-up/reaksi atau talking-head. Pergantian mulut yang terdokumentasi bersifat ritmis, bukan sinkronisasi fonem dengan audio.
- `detektif` / `detektifa`: boneka vektor hanya bila diminta atau dibutuhkan kemampuan pose/gestur yang memang tersedia; jangan otomatis mencampur gaya.
- `benda`: pilih satu benda foto yang relevan dan serasi dengan karakter. Jangan gunakan `benda` bersamaan dengan `ilustrasi` pada adegan yang sama.
- Jangan mengarang nama pose, ekspresi, file aset, atau parameter baru.

### Batas animasi yang harus dinyatakan jujur

Pose berganti, napas/goyang otomatis, pegas masuk, dan perubahan mulut ritmis bukan bukti bahwa sistem mendukung acting kompleks, finger animation, eye tracking, lip-sync fonem, atau ekspresi kontinu. Bentuk mulut lip-sync yang disebut di `tokoh-foto.md` belum tersambung ke animasi wajah. Jangan mengklaim kemampuan itu tersedia.

Jika dibutuhkan performa di luar aset/engine saat ini, tandai sebagai **custom / belum teruji**, jelaskan aset atau kode yang diperlukan, dan jangan masukkan sebagai properti `proyek.json` baru. Minta persetujuan sebelum mengubah aset brand atau mesin.

## 4. Rancang blocking dan eyeline

Untuk setiap kemunculan penting, catat secara ringkas di storyboard atau bagian `PRODUKSI.md` yang sudah ada:

1. **Posisi:** kiri/kanan/tengah sesuai ruang layout yang disediakan mesin.
2. **Arah pandang:** menghadap objek/bukti/teks yang sedang dibahas; manfaatkan aturan orientasi aset yang sudah ada.
3. **Jarak kamera:** close-up untuk reaksi, setengah badan untuk host/penjelasan, badan penuh untuk gerak masuk atau interaksi ruang bila aset mendukung.
4. **Ruang aman:** jangan menaruh karakter di atas caption, judul, bukti, atau area teks.
5. **Kontinuitas:** posisi, skala, arah pandang, pose, properti, dan pencahayaan tidak meloncat tanpa motivasi.

Jangan mengandalkan koordinat absolut atau tata letak manual yang melewati `src/tata.tsx`. Ikuti tata letak adaptif dan hasil `cek.jpg`.

## 5. Acting beat: niat → aksi → reaksi → jeda

Untuk adegan karakter yang penting, gunakan urutan editorial berikut sebagai panduan waktu—bukan fitur runtime baru:

- **Niat:** penonton memahami apa yang sedang dicari/dipikirkan karakter.
- **Aksi:** pose/kemunculan yang tersedia memperjelas tindakan.
- **Reaksi:** karakter merespons hasil atau perubahan informasi bila ada pose yang sesuai.
- **Jeda:** beri waktu bagi penonton membaca bukti atau memahami ekspresi.

Tidak semua beat perlu empat tahap. Untuk adegan pendek, satu pose yang tepat lebih baik daripada pergantian pose yang ramai. Hindari pose berubah hanya karena durasi adegan berjalan.

## 6. Ekspresi dan emosi

- Gunakan ekspresi hanya jika didukung pemetaan ekspresi yang ada.
- Ekspresi harus sejalan dengan narasi dan fakta; jangan membuat karakter tampak panik, gembira, atau menuduh tanpa alasan cerita.
- Reaksi besar dipakai hemat. Gunakan `serius` atau `netral` sebagai dasar ketika emosi tidak perlu ditonjolkan.
- Jangan menyiratkan bahwa karakter mengetahui fakta yang belum diungkap kepada penonton.
- Untuk materi sensitif/keagamaan, hindari acting yang tidak pantas atau penggambaran tokoh suci; patuhi batasan di `storyboard.md`.

## 7. Interaksi dengan properti dan bukti

- Karakter boleh menunjuk atau memeriksa elemen yang memang terlihat dan relevan.
- Jangan menampilkan karakter seolah memegang objek jika pose/aset tidak mendukung kontak tersebut.
- Jangan mengubah ilustrasi, dokumen, atau rekonstruksi menjadi bukti autentik.
- Jaga urutan visual: karakter mengarahkan perhatian, lalu bukti/diagram tetap menjadi fokus utama.
- Bila interaksi tangan/properti tidak didukung, gunakan framing, pose menunjuk yang tersedia, atau tampilkan objek terpisah; jangan mengarang animasi tangan.

## 8. Pacing dan variasi

- Gunakan karakter pada hook, reaksi, transisi yang bermakna, atau penutup sesuai kebutuhan cerita.
- Patuhi batas kemunculan tokoh dalam `storyboard.md`; jangan membuat karakter mendominasi adegan isi.
- Variasikan peran, framing, dan pose berdasarkan fungsi, bukan rotasi acak.
- Beri ruang bagi diagram/peragaan untuk menjelaskan tanpa karakter ketika itu lebih jelas.
- Jangan mengulang pose identik pada beat berdekatan kecuali pengulangan itu disengaja sebagai motif.

## 9. QC performa karakter

Sebelum paket produksi:

- [ ] Karakter memiliki fungsi naratif yang jelas pada setiap kemunculan.
- [ ] Jenis karakter konsisten dan identitas brand tidak diubah.
- [ ] Pose/ekspresi benar-benar tersedia dan sesuai makna.
- [ ] Tidak ada klaim lip-sync atau acting yang tidak didukung.
- [ ] Arah pandang dan blocking membantu fokus penonton.
- [ ] Karakter tidak menutupi teks, caption, diagram, atau bukti.
- [ ] Skala dan posisi konsisten antarshot yang berkesinambungan.
- [ ] Properti tidak tampak disentuh/dipegang bila aset tidak mendukung.
- [ ] Kemunculan karakter tidak berlebihan dan tidak mengurangi visual penjelas.
- [ ] Preview/`cek.jpg` diperiksa; jika belum tersedia, QC visual dinyatakan belum final.

## 10. Batas perubahan teknis

Referensi ini hanya lapisan pengarahan. Tidak menambah schema `proyek.json`, properti, jenis adegan, API, file wajib proyek, atau dependensi. Jangan mengubah `fotoTokoh.tsx`, aset WebP, `sherlocomp.tsx`, template, atau runner untuk menerapkan panduan ini. Pekerjaan teknis baru memerlukan persetujuan dan pengujian regresi terpisah.
