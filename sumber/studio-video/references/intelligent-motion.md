# Intelligent Scene & Motion Engine — gerak yang punya alasan

Tujuan: membuat setiap adegan terasa disutradarai, bukan sekadar gambar yang diberi zoom, pan, atau transisi. Referensi ini menerjemahkan keputusan Visual Director menjadi **rencana gerak per shot** yang sesuai kemampuan template. Ini lapisan pengarahan; bukan mesin animasi baru.

## 1. Prinsip utama: gerak harus menyampaikan sesuatu

Sebelum memberi gerak, jawab satu pertanyaan: **apa yang penonton pahami atau rasakan karena elemen ini bergerak?** Gerak hanya dipakai bila membantu salah satu fungsi berikut:

- **Mengungkap:** sesuatu masuk/terlihat setelah informasi disiapkan.
- **Mengarahkan perhatian:** mata berpindah ke bukti atau detail yang relevan.
- **Menjelaskan proses:** urutan, sebab-akibat, perubahan, atau cara kerja terlihat.
- **Mengikuti aksi:** kamera/objek mengikuti tindakan yang sedang berlangsung.
- **Menegaskan emosi:** reaksi karakter atau perubahan suasana punya alasan naratif.
- **Memberi ruang:** gerak melambat atau berhenti agar penonton membaca dan memahami.

Jika gerak tidak menambah makna, gunakan keadaan statis. Jangan menambahkan animasi hanya agar layar tidak diam.

## 2. Audit gerak bawaan sebelum menambah gerak

Template sudah memiliki gerak otomatis. Sebelum merencanakan gerak tambahan, periksa kode aktual yang ada di paket dan referensi terkait. Pada template saat ini, antara lain:

- `Kamera` di `src/Video.tsx` memberi dorongan zoom perlahan pada isi adegan.
- `Muncul` memakai spring untuk kemunculan elemen.
- `Transisi` mengatur beberapa gaya perpindahan antarscene pada jalur non-sinema.
- `Denyut` memberi skala sangat halus pada adegan sinema.
- `LapisanSinema` dan `Suasana` menambahkan tekstur/atmosfer serta gerak latar berlapis.
- `src/hidup.tsx` menyediakan animasi khusus untuk jenis yang terdaftar pada `HIDUP` (saat ini `pembuka`, `timbangan`, `grafik`, `lini`, `tangga`).
- Adegan sinema memakai transisi rembesan dan freeze sesuai `references/sinema.md`.

Daftar ini adalah kemampuan yang terlihat pada versi template yang diperiksa, bukan jaminan untuk semua versi atau semua jenis adegan. Jika template berubah, baca implementasi aktual. Jangan mengasumsikan bahwa setiap jenis adegan memiliki animasi khusus.

**Konsekuensi praktis:** jangan menumpuk zoom/push-in tambahan di atas gerak kamera bawaan tanpa alasan. Untuk adegan yang perlu tetap terbaca atau memperlihatkan demo, gunakan pengaturan yang memang tersedia (misalnya `beku: 0` untuk kebutuhan gerak penuh sebagaimana dijelaskan di `sinema.md`) dan validasi melalui pratinjau.

## 3. Motion brief per adegan

Untuk setiap shot penting, catat ringkas dalam storyboard/`PRODUKSI.md` yang sudah ada:

`fokus → keadaan awal → aksi/perubahan → keadaan akhir → gerak kamera → titik berhenti/waktu baca`

Contoh keputusan (bukan properti JSON baru):
- Diagram jaringan: perangkat muncul satu per satu, lalu koneksi penyusup ditandai; kamera tidak perlu ikut bergerak.
- Bukti dokumen: mulai dari tampilan keseluruhan, kemudian detail yang relevan menjadi fokus; tahan cukup lama agar terbaca.
- Karakter bereaksi: karakter bergerak setelah bukti muncul, bukan bersamaan sehingga perhatian terbagi.
- Kesimpulan: elemen penting terungkap, gerak berhenti, lalu beri hold sebelum penutup.

Jangan menambahkan kolom atau file wajib baru. Catat seperlunya di storyboard yang telah tersedia.

## 4. Hierarki gerak dan anggaran perhatian

Gunakan satu **gerak primer** per shot. Maksimal satu gerak sekunder yang halus bila tidak mengganggu. Pilih hierarki:

1. **Primer:** perubahan yang membawa informasi utama (misalnya grafik tumbuh, jalur terbentuk, objek berpindah).
2. **Sekunder:** gerak pendukung (misalnya karakter mengangguk atau latar berparalaks).
3. **Atmosfer:** tekstur/debu/denyut yang tidak boleh mengalahkan isi.

Jika semua lapisan bergerak bersamaan, kurangi lapisan sekunder lebih dahulu, lalu atmosfer. Jangan mengurangi keterbacaan demi mempertahankan efek.

Hindari:
- semua objek masuk dengan arah dan timing yang sama;
- zoom, shake, bounce, glow, dan transisi dramatis pada satu shot;
- gerak berulang tanpa perubahan informasi;
- kamera bergerak saat diagram atau teks perlu dibaca;
- gerak karakter yang menarik perhatian ketika bukti/produk adalah fokus;
- efek suara untuk setiap animasi kecil.

## 5. Kurva waktu: antisipasi, aksi, payoff, hold

Untuk gerak yang penting, rancang empat fase sesuai kebutuhan (tidak harus semuanya tampak):

- **Antisipasi:** petunjuk visual kecil atau jeda yang menyiapkan aksi.
- **Aksi:** perubahan utama berlangsung dengan jelas.
- **Payoff:** hasil/relasi baru terlihat; jangan memotong terlalu cepat.
- **Hold:** gerak berhenti agar penonton memahami hasil.

Jangan mengarang durasi animasi atau parameter API. Sesuaikan dengan durasi shot, jumlah kata, narasi, freeze sinema, dan waktu baca dalam `storyboard.md`/`sinema.md`. Untuk proses yang harus terlihat utuh, jangan biarkan freeze atau transisi menutup bagian penting; gunakan opsi yang sudah didukung dan periksa hasil pratinjau.

## 6. Pilih gerak sesuai jenis informasi

| Isi yang dijelaskan | Bahasa gerak yang diutamakan | Hindari |
|---|---|---|
| Proses/langkah | urutan satu per satu, aksi terlihat sampai selesai | semua langkah muncul sekaligus |
| Perbandingan | dua kondisi setara, perubahan fokus yang jelas | skala/posisi yang membuat perbandingan bias |
| Data/grafik | pertumbuhan/penandaan data yang benar-benar ada | angka/gerak dramatis tanpa sumber |
| Bukti/detail | reveal atau penekanan lokal, lalu hold | kamera/tekstur mengganggu pembacaan |
| Reaksi manusia | gerak karakter singkat setelah pemicu | karakter terus bergerak tanpa fungsi |
| Konsep abstrak | diagram/metafora yang konsisten dan berlabel bila perlu | metafora yang disangka kejadian nyata |
| Penutup | gerak mereda, jawaban/CTA terbaca | gerak baru yang bersaing dengan CTA |

Gerak tidak boleh mengubah makna data, urutan kejadian, atau tingkat kepastian klaim. Untuk kasus nyata, tetap pisahkan bukti, ilustrasi, rekonstruksi, metafora, dan hal yang belum diketahui seperti di `ai-visual-director.md`.

## 7. Continuity gerak antarscene

Periksa kesinambungan:
- arah gerak dan arah pandang;
- posisi relatif karakter, objek, dan bukti;
- skala objek ketika dibandingkan;
- keadaan objek sebelum dan sesudah cut;
- sumber/arah cahaya dan palet;
- tempo: shot cepat tidak selalu harus diikuti shot cepat;
- audio: cut, SFX, dan musik mendukung aksi yang benar-benar terlihat.

Gunakan hard cut sebagai default. Match cut/cut on action hanya jika bentuk, arah, atau aksi benar-benar berhubungan. Jangan memaksa transisi seragam ke seluruh video.

## 8. Peta gerak per babak

Untuk video menengah/kompleks, buat kurva sederhana:

- **Hook:** satu gerak dominan yang segera memperjelas masalah atau pertanyaan.
- **Orientasi:** gerak lebih tenang agar konteks terbaca.
- **Penyelidikan/penjelasan:** gerak bertahap, setiap perubahan menambah petunjuk.
- **Klimaks/payoff:** gerak paling tegas hanya pada momen yang memang penting.
- **Penutup:** gerak mereda; jawaban dan ajakan menjadi fokus.

Jangan menaikkan intensitas terus-menerus. Kontras antara gerak dan diam membuat momen penting terasa lebih kuat.

## 9. QC gerak sebelum paket

Periksa storyboard dan, jika tersedia, pratinjau/render:
1. Apakah gerak utama menjelaskan sesuatu atau mengarahkan perhatian?
2. Apakah penonton sempat melihat awal, aksi, dan hasil?
3. Apakah gerak bawaan template sudah cukup sehingga gerak tambahan tidak diperlukan?
4. Apakah teks, UI, angka, dan bukti tetap terbaca selama gerak?
5. Apakah freeze, transisi, atau cut memotong informasi penting?
6. Apakah continuity arah, posisi, skala, dan keadaan objek terjaga?
7. Apakah audio mendukung gerak tanpa membanjiri narasi?

Jika belum ada hasil render/pratinjau yang dapat dilihat, sebut QC gerak final belum dilakukan. Jangan mengklaim gerak telah diuji. Untuk `custom.tsx` atau perubahan kode animasi, tandai belum teruji dan gunakan mode pratinjau sesuai `SKILL.md`.

## 10. Batas kompatibilitas

Referensi ini tidak menambahkan:
- properti atau schema `proyek.json`;
- jenis adegan, komponen, fungsi, atau API Remotion;
- preset gerak yang diklaim sudah tersedia padahal belum ada di template;
- file wajib baru dalam folder proyek;
- perubahan runner, cache, workflow, atau mesin render.

Jika ide gerak memerlukan kode baru, ikuti `references/remotion.md`, gunakan `src/custom.tsx` hanya bila diperlukan, lalu tandai sebagai belum teruji dan buat pratinjau terlebih dahulu. Jangan mengubah template inti hanya untuk satu shot tanpa alasan kuat dan pemeriksaan regresi.
