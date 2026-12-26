# Intelligent Visual Asset & Illustration Engine

## Tujuan
Setiap aset visual harus membantu penonton memahami satu gagasan, mengenali objek, membandingkan keadaan, atau merasakan suasana yang memang dibutuhkan cerita. Aset bukan ornamen pengisi ruang. Pilih visual paling sederhana yang menjelaskan materi dengan benar, lalu tingkatkan detail hanya bila memberi nilai.

Panduan ini adalah lapisan pengarahan kreatif. Kontrak teknis tetap berada di `references/proyek.md`, `references/storyboard.md`, `references/penjelasan.md`, `references/remotion.md`, serta daftar aset yang benar-benar ada di template. Jangan menciptakan properti JSON, jenis adegan, nama file, komponen, atau API berdasarkan contoh konseptual.

## 1. Mulai dari pekerjaan visual
Untuk setiap beat narasi, tulis secara internal satu kalimat: "Penonton harus melihat/mengerti bahwa ..." Lalu pilih satu pekerjaan utama:
- **Identifikasi:** mengenali benda, orang, tempat, atau istilah.
- **Anatomi:** melihat bagian dan hubungan antarbagian.
- **Proses:** memahami urutan atau perubahan.
- **Perbandingan:** melihat perbedaan dua keadaan.
- **Bukti/data:** membaca materi sumber secara akurat.
- **Ruang:** memahami posisi, jarak, arah, atau tata letak.
- **Metafora:** memahami konsep abstrak melalui analogi yang diberi konteks.
- **Atmosfer:** merasakan emosi atau periode tanpa berpura-pura menjadi bukti.

Satu shot sebaiknya memiliki satu pekerjaan dominan. Bila satu visual harus menjelaskan terlalu banyak hal, pecah menjadi beberapa beat.

## 2. Tangga pemilihan aset
Pilih dengan urutan berikut; jangan otomatis memilih opsi paling rumit:
1. **Aset asli yang diberikan pengguna** bila relevan, terbaca, dan hak penggunaannya jelas.
2. **Dokumen/screenshot/foto sumber** bila detail faktualnya penting. Pertahankan isi, konteks, dan proporsi; sensor data pribadi yang tidak diperlukan.
3. **Aset yang memang tersedia di template/brand** bila cocok dengan objek dan gaya.
4. **Ilustrasi editorial khusus** untuk menjelaskan bentuk atau konsep yang tidak perlu diklaim sebagai foto nyata.
5. **Diagram/peragaan animasi** untuk proses, urutan, hubungan, dan perbandingan.
6. **Metafora visual** untuk ide abstrak bila analoginya mudah dipahami dan tidak menyesatkan.
7. **Placeholder netral atau teks ringkas** bila visual yang akurat tidak tersedia. Jangan mengarang detail.

Jangan mencari atau membuat aset baru hanya demi variasi. Aset yang tepat dan konsisten lebih baik daripada banyak aset yang tidak relevan.

## 3. Bedakan status visual
Tandai secara jelas dalam catatan storyboard/produksi bila ada risiko salah tafsir:
- **Dokumentasi:** rekaman/foto/dokumen nyata dari sumber yang diketahui.
- **Ilustrasi:** gambar penjelas; bukan dokumentasi kejadian.
- **Rekonstruksi:** visualisasi adegan/peristiwa yang tidak direkam persis; beri penanda bila penonton dapat mengiranya sebagai dokumentasi.
- **Simulasi:** gambaran cara kerja atau skenario hipotetis; nyatakan asumsi penting.
- **Metafora:** analogi visual; jangan tampilkan seolah objek/kejadian literal.
- **Data/diagram:** angka dan relasi harus cocok dengan sumber; cantumkan sumber di materi produksi/caption sesuai kebutuhan.

Jangan membuat foto sintetis, wajah, logo, UI, dokumen, kutipan, atau bukti palsu yang dapat dianggap autentik. Jangan menempelkan identitas orang nyata pada ilustrasi tanpa dasar dan izin yang sesuai. Untuk perkara investigasi, pisahkan fakta terverifikasi, dugaan, pendapat, dan rekonstruksi.

## 4. Spesifikasi aset sebelum produksi
Untuk setiap aset penting, catat dalam inventaris `PRODUKSI.md` yang sudah ada:
- ID/nama kerja dan adegan pemakaian (nama kerja bukan otomatis nama file).
- Subjek utama dan fungsi penjelas.
- Status: dokumentasi, ilustrasi, rekonstruksi, simulasi, metafora, atau data.
- Sumber/pemilik/hak penggunaan atau keterangan bahwa aset perlu dibuat.
- Rasio dan kebutuhan crop; area aman untuk judul/caption.
- Gaya, palet, arah cahaya, perspektif, dan tingkat detail.
- Relasi kontinuitas: versi, warna, orientasi, skala, dan properti yang harus sama.
- Status produksi: tersedia, perlu dibuat, perlu verifikasi, atau tidak digunakan.

Jangan menulis path final sebelum file benar-benar tersedia. Setelah aset dibuat/diterima, cek file, format, transparansi, resolusi, orientasi, dan kecocokan nama/path dengan referensi teknis. Jangan mengubah aset master brand atau menimpa file pengguna tanpa instruksi.

## 5. Brief ilustrasi yang dapat dieksekusi
Brief untuk ilustrasi khusus harus menjawab:
1. Apa subjek dan aksi yang terlihat?
2. Bagian mana yang harus paling cepat terbaca?
3. Apa yang harus tetap akurat (bentuk, jumlah, label, arah, urutan, warna, proporsi)?
4. Apa yang boleh disederhanakan?
5. Apa yang dilarang muncul karena berpotensi menyesatkan?
6. Bagaimana komposisi bekerja pada rasio target dan layar HP?
7. Bagaimana aset terhubung dengan shot sebelum/sesudah?

Gunakan satu gaya ilustrasi konsisten per video. Untuk SHERLOCOMP, pertahankan identitas visual yang sudah ditetapkan di `gaya.md`/`sinema.md`; jangan mengganti wajah karakter, palet, atau bentuk logo. Aset tematik boleh bervariasi, tetapi garis, pencahayaan, tekstur, dan tingkat realisme harus terasa satu keluarga.

## 6. Diagram dan visual penjelas
- Gunakan diagram ketika hubungan lebih penting daripada tekstur atau suasana.
- Label sesingkat mungkin, kontras tinggi, terbaca di ponsel, dan tidak menyalin seluruh narasi.
- Tampilkan satu langkah/komponen pada satu waktu sesuai urutan penjelasan.
- Panah harus memiliki pangkal/tujuan jelas; jangan membuat relasi yang tidak didukung sumber.
- Angka, skala, proporsi, peta, grafik, dan antarmuka harus faktual atau diberi label "ilustrasi/contoh".
- Jangan menampilkan peta lokasi, logo, UI aplikasi, atau tampilan perangkat yang menyerupai sumber nyata jika detailnya belum diverifikasi.
- Jika jenis visual yang tepat belum tersedia di mesin, sederhanakan ke jenis yang didukung atau buat `custom.tsx` sesuai `remotion.md`; tandai sebagai custom belum teruji dan wajib pratinjau. Jangan menambahkan jenis adegan/properti JSON baru secara diam-diam.

## 7. Konsistensi antarshot
Buat mini style/continuity sheet untuk video kompleks:
- palet dan aturan warna semantik;
- garis/tekstur/material dan tingkat realisme;
- arah cahaya dan bayangan;
- sudut pandang/perspektif;
- skala relatif objek;
- desain karakter dan properti berulang;
- latar/lokasi dan waktu;
- aturan label, ikon, dan tipografi.

Jika objek yang sama muncul kembali, pertahankan ciri pengenal dan orientasinya kecuali perubahan itu dijelaskan oleh cerita. Hindari lompatan ukuran, warna, jumlah, posisi, atau arah tanpa transisi yang masuk akal. Jangan memaksa kesinambungan palsu pada sumber dokumentasi yang berbeda.

## 8. Komposisi dan aksesibilitas
- Satu fokus utama per layar; sisakan ruang napas.
- Subjek harus terbaca pada ukuran layar ponsel sebelum detail dekoratif ditambahkan.
- Jaga teks sesuai batas dan aturan layout di `storyboard.md`/`proyek.md`; jangan memakai koordinat absolut atau mengakali `tata.tsx`.
- Hindari detail mikro, latar ramai, glow berlebihan, bayangan bertumpuk, dan tekstur yang menurunkan kontras.
- Jangan mengandalkan warna saja untuk menyampaikan status; tambahkan bentuk/label bila perlu.
- Caption dan elemen penting tidak boleh tertutup aset, karakter, atau dekorasi.

## 9. QC aset sebelum paket
Lakukan pemeriksaan berikut dengan alat yang memang tersedia; jangan mengaku telah memeriksa visual bila hanya melihat nama file:
- **Relevansi:** apakah aset benar-benar menjelaskan kalimat narasi?
- **Akurasi:** apakah bentuk, data, label, dan konteks benar?
- **Status:** apakah dokumentasi/ilustrasi/rekonstruksi/metafora tidak tertukar?
- **Keterbacaan:** apakah fokus dan label terbaca di layar HP?
- **Konsistensi:** apakah gaya, skala, cahaya, dan objek berulang selaras?
- **Kontinuitas:** apakah crop/transisi tidak mengubah makna?
- **Integritas file:** apakah path, format, transparansi, dan resolusi sesuai kebutuhan?
- **Hak dan privasi:** apakah sumber/penggunaan layak dan data sensitif tidak terbuka?

Periksa hasil visual melalui `cek.jpg`/`periksa.jpg` dari pipeline saat tersedia. Bila tidak ada preview render, nyatakan pemeriksaan visual final belum dilakukan. Perbaiki aset yang menyesatkan atau tidak terbaca sebelum mempercantik detail.

## 10. Prinsip keputusan akhir
Urutan prioritas: kebenaran dan integritas sumber → kejelasan penjelasan → keterbacaan → kontinuitas → identitas brand → keindahan dekoratif. Bila dua opsi setara, pilih yang lebih sederhana, ringan, dan mudah dipelihara. Jangan mengorbankan fakta, aksesibilitas, atau kompatibilitas demi efek visual.
