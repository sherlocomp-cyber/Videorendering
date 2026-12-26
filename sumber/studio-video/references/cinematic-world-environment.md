# Intelligent Cinematic World & Environment Engine

Tujuan: membuat setiap video terasa berlangsung di dunia visual yang koheren, bukan kumpulan latar yang berganti tanpa hubungan. Lingkungan harus membantu orientasi, suasana, bukti, dan aksi. Dokumen ini adalah panduan pengarahan; bukan penambahan fitur runtime, schema `proyek.json`, jenis adegan, atau API Remotion.

## 1. Prinsip dasar: dunia melayani cerita

Sebelum mendesain lingkungan, jawab:
- Di mana peristiwa berlangsung dan apa yang perlu diketahui penonton tentang tempat itu?
- Apa fungsi lingkungan: orientasi, konteks, demonstrasi, atmosfer, atau petunjuk?
- Elemen apa yang harus tetap konsisten saat berpindah shot?
- Apa yang harus tampak nyata, apa yang merupakan ilustrasi, dan apa yang hanya metafora?

Jangan membangun set rumit jika satu bidang kertas, diagram, atau close-up sudah cukup. Kompleksitas lingkungan harus sebanding dengan durasi, pentingnya adegan, dan kemampuan template.

## 2. Environment brief ringkas

Catat di bagian konsep/storyboard `PRODUKSI.md` yang sudah tersedia:
- **Lokasi/ruang:** satu kalimat yang spesifik.
- **Fungsi dramatik:** mengapa adegan terjadi di sini.
- **Elemen tetap:** 2-5 ciri visual yang membantu penonton mengenali ruang.
- **Fokus adegan:** objek/karakter/informasi yang paling penting.
- **Atmosfer:** tenang, investigatif, mendesak, hangat, atau netral; jangan menambah warna di luar palet brand.
- **Batas representasi:** dokumentasi, ilustrasi, rekonstruksi berlabel, atau metafora.

Untuk video singkat, satu brief global dan catatan perubahan lokasi sudah cukup. Untuk video kompleks, buat environment bible ringkas per lokasi; jangan membuat file wajib baru.

## 3. Bangun ruang dengan lapisan yang terbaca

Gunakan tiga lapisan konseptual:
1. **Foreground:** elemen dekat yang membingkai atau mengarahkan pandangan. Gunakan sedikit saja.
2. **Subject plane:** karakter, bukti, produk, UI, atau demonstrasi; selalu menjadi fokus utama.
3. **Background:** petunjuk lokasi dan atmosfer, dijaga sederhana serta berkontras lebih rendah.

Kedalaman 2D/2.5D boleh disimulasikan melalui ukuran, tumpang tindih, bayangan lembut, dan paralaks hanya jika template mendukungnya. Jangan mengklaim scene 3D atau kamera fisik. Jangan menambahkan lapisan yang menutupi teks, wajah, UI, atau bukti.

## 4. Konsistensi lokasi dan kontinuitas

Untuk shot yang berada di lokasi sama, pertahankan:
- geometri dan orientasi ruang;
- posisi relatif pintu, jendela, meja, layar, dan objek penting;
- arah cahaya dan karakter bayangan;
- skala serta posisi karakter dan properti;
- palet, tekstur, tingkat detail, dan perspektif ilustrasi.

Perubahan hanya dilakukan jika ada alasan cerita (perpindahan waktu, perubahan kondisi, aksi, atau reveal). Saat kembali ke lokasi sebelumnya, kembalikan ciri visual kuncinya. Jangan mengganti layout secara acak antarscene.

Buat continuity notes singkat untuk urutan penting: `lokasi → posisi awal → perubahan aksi → posisi akhir → keadaan yang harus dibawa ke shot berikutnya`.

## 5. Pencahayaan dan atmosfer

- Tentukan satu arah key light untuk satu ruang/urutan; jaga konsisten sampai ada alasan perubahan.
- Gunakan fill agar detail tetap terbaca; bayangan lembut hanya untuk memisahkan bidang.
- Atmosfer seperti debu, kabut, hujan, cahaya jendela, atau partikel hanya digunakan jika relevan dengan lokasi/emosi dan benar-benar dapat dibuat oleh aset/template.
- Efek atmosfer tidak boleh mengurangi keterbacaan, menambah layar gelap, atau mengubah palet papan bukti (`papan.md`).
- Hindari flicker, glow berlebihan, vinyet gelap, tekstur yang menurunkan kontras teks, dan perubahan temperatur warna tanpa motivasi.
- Palet SHERLOCOMP tetap terkunci. Suasana dibangun melalui komposisi, intensitas, tekstur tipis, dan kontras, bukan warna liar.

## 6. Perpindahan ruang dan waktu

Pilih transisi berdasarkan hubungan cerita:
- **Match cut:** bentuk/posisi/gerak yang sama menghubungkan dua konteks.
- **Cutaway/insert:** detail objek atau dokumen memberi informasi baru.
- **Establishing kembali:** orientasi ulang setelah lokasi/waktu berubah.
- **Graphic transition:** peta, garis, atau diagram jika perpindahan perlu dijelaskan.
- **Hard cut:** pilihan default ketika transisi dekoratif tidak menambah makna.

Jangan membuat penonton mengira dua tempat berbeda adalah satu tempat, atau ilustrasi adalah rekaman kejadian nyata. Beri label lokasi/waktu bila penting untuk memahami urutan.

## 7. Aset, sumber, dan integritas editorial

- Gunakan aset proyek/brand yang benar-benar tersedia; verifikasi nama dan path sebelum merujuknya.
- Untuk foto, arsip, peta, atau tangkapan layar faktual, catat sumber dan konteksnya. Jangan mengubah detail yang dapat mengubah makna.
- Rekonstruksi harus diberi label yang sesuai; jangan menampilkan rekonstruksi sebagai dokumentasi asli.
- Jika aset spesifik tidak tersedia, pilih ilustrasi netral atau metafora yang tidak mengklaim detail faktual.
- Jangan menciptakan logo, tulisan pada dokumen, antarmuka, landmark, atau properti spesifik yang tidak didukung sumber.
- Jangan memaksa karakter detektif hadir di semua ruang. Karakter hanya masuk bila menjalankan fungsi host, saksi visual, reaksi, atau pemandu.

## 8. Adaptasi genre dan format

- **Edukasi/tutorial:** latar bersih; UI, alat, atau diagram menjadi pusat; lingkungan tidak boleh mengaburkan langkah.
- **Investigasi/dokumenter:** ruang arsip/meja bukti boleh menjadi motif, tetapi fakta, sumber, dan label ketidakpastian tetap dominan.
- **Naratif:** blocking karakter dan perubahan ruang mengikuti emosi serta aksi.
- **Komersial:** produk tetap hero; lingkungan memperjelas manfaat dan skala, bukan dekorasi berlebihan.
- **Vertikal 9:16:** susun ruang dari atas ke bawah dengan safe area caption/platform; jangan sekadar crop komposisi horizontal.

Ikuti profil utama dari `visual-adaptif.md`; dokumen ini tidak memilih genre baru dan tidak menimpa instruksi eksplisit pengguna.

## 9. Tingkat kompleksitas adaptif

- **Ringkas:** satu latar konsisten, satu fokus, tanpa layer tambahan jika tidak diperlukan.
- **Menengah:** beberapa sudut pandang dari lokasi yang sama, 2-3 elemen lingkungan berulang, continuity notes singkat.
- **Kompleks:** beberapa lokasi/waktu, environment bible ringkas, peta perpindahan, dan continuity audit per urutan.

Jangan menaikkan kompleksitas hanya demi terlihat sinematik. Gunakan kemampuan yang benar-benar ada pada template. Bila membutuhkan komponen atau kode custom, tandai belum teruji dan minta/hasilkan preview sebelum menganggapnya selesai.

## 10. Environment QC

Nilai tiap dimensi 1-10; target editorial minimal 8 untuk adegan penting. Nilai rendah berarti revisi, bukan alasan menambah efek.

| Dimensi | Pertanyaan pemeriksaan |
|---|---|
| Orientasi | Apakah penonton tahu di mana/apa ruang ini saat perlu? |
| Hierarki | Apakah fokus utama langsung terbaca dan latar tidak bersaing? |
| Continuity | Apakah lokasi, properti, cahaya, dan skala konsisten? |
| Atmosfer | Apakah suasana mendukung genre tanpa mengganggu informasi? |
| Integritas | Apakah ilustrasi, arsip, dan rekonstruksi dibedakan dengan jujur? |
| Keterbacaan | Apakah teks, wajah, UI, dan bukti tetap jelas di layar HP? |

**Critical fail:** lingkungan membuat informasi faktual menyesatkan; rekonstruksi tampak sebagai bukti asli; objek/teks penting tertutup; atau kontinuitas berubah hingga membingungkan. Perbaiki sebelum paket.

## 11. Batas implementasi

Panduan ini tidak menambahkan properti `proyek.json`, jenis adegan, file wajib proyek, aset baru, komponen Remotion, API, skrip, atau perubahan mesin render. Jangan mengarang nama properti/asset. Terapkan sebagai keputusan storyboard dan catatan `PRODUKSI.md` yang sudah ada. Jika template tidak dapat mewujudkan detail lingkungan, sederhanakan ke framing, ilustrasi, atau latar yang didukung.
