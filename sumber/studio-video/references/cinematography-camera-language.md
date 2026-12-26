# Intelligent Cinematography & Camera Language Engine

Tujuan: mengarahkan kamera virtual agar setiap shot punya sudut pandang, komposisi, skala, dan gerak yang mendukung cerita. Ini adalah panduan pengarahan untuk template Remotion 2D/2.5D yang tersedia—bukan klaim kamera fisik, lensa optik, atau render 3D.

## 1. Mulai dari alasan kamera
Sebelum memilih shot, jawab:
- Apa yang harus dilihat penonton terlebih dahulu?
- Informasi/emosi apa yang harus muncul dari sudut pandang ini?
- Apakah kamera perlu bergerak, atau shot statis lebih kuat?
- Apakah ruang cukup untuk judul, caption, karakter, dan safe area platform?
Jika jawaban tidak jelas, sederhanakan framing. Jangan memilih sudut hanya demi variasi.

## 2. Shot scale dan fungsi
| Skala | Fungsi | Risiko yang dikendalikan |
|---|---|---|
| Extreme detail | petunjuk kecil, angka, bagian UI | detail terlalu kecil/terpotong |
| Close-up | ekspresi, reaksi, objek utama | kehilangan konteks |
| Medium | karakter dan properti berinteraksi | tangan/objek saling menutupi |
| Wide / establishing | lokasi, relasi ruang, skala | dekorasi mengalahkan fokus |
| Over-shoulder | mengarahkan mata ke dokumen/layar | bahu menutupi bukti |
| Top-down | susunan bukti, langkah, perbandingan | hierarki baca tidak jelas |
| POV | tutorial atau pengalaman pengguna | UI/urutan tindakan tidak akurat |
Pilih skala berdasarkan fungsi, bukan rotasi wajib. Satu shot = satu pusat perhatian utama.

## 3. Sudut dan perspektif
- Eye-level: netral, dekat, mudah dibaca.
- High angle: memperlihatkan susunan, kerentanan, atau gambaran menyeluruh; jangan otomatis bermakna lemah.
- Low angle: memberi bobot/skala; gunakan hemat agar tidak terasa mengintimidasi tanpa alasan.
- Dutch angle: hanya untuk disorientasi yang disengaja; hindari pada materi edukasi yang perlu jelas.
- Top-down: cocok untuk diagram, meja bukti, dan proses berurutan.
- Over-shoulder/POV: hanya bila posisi karakter dan objek yang dilihat konsisten.
Perspektif harus koheren antarelemen. Jangan menggabungkan objek dengan sudut pandang yang saling bertentangan kecuali memang gaya kolase yang disengaja.

## 4. Gerak kamera virtual
Gerak hanya dipilih bila membantu orientasi, pengungkapan, atau emosi:
- Push-in: mempersempit perhatian ke petunjuk/reaksi.
- Pull-back: mengungkap hubungan atau konteks yang lebih luas.
- Pan: mengikuti urutan atau subjek secara horizontal.
- Tilt: mengungkap struktur vertikal.
- Tracking: menjaga subjek tetap terbaca saat bergerak.
- Parallax: memisahkan bidang ruang bila aset mendukung lapisan yang benar.
- Locked-off: mempertahankan perhatian pada bukti, teks, atau momen refleksi.
Gerak harus sesuai kemampuan aktual template. Jangan menambahkan properti, jenis adegan, atau API yang belum ada. Jika perlu kode custom, tandai belum teruji dan gunakan mode pratinjau.

## 5. Komposisi dan ruang aman
- Tetapkan fokus utama, elemen pendukung, dan latar.
- Gunakan rule of thirds, simetri, leading lines, framing, atau negative space hanya jika mendukung pesan.
- Sediakan look room, headroom, dan ruang gerak; jangan memotong sendi atau objek penting secara canggung.
- Jaga teks keluar dari wajah, tangan, bukti, dan area kontrol UI.
- Rancang komposisi native untuk rasio target; jangan mengandalkan crop dari rasio lain.
- Periksa keterbacaan pada layar ponsel dan safe area platform.
- Hindari menaruh semua elemen di tengah atau memenuhi seluruh kanvas.

## 6. Lensa sebagai bahasa, bukan simulasi palsu
Istilah wide, normal, telephoto, macro, depth of field, dan compression boleh dipakai untuk menjelaskan rasa framing/ilustrasi. Jangan mengklaim simulasi optik fisik jika template tidak menghitung karakteristik lensa. Gunakan ukuran relatif, perspektif aset, blur, dan lapisan hanya jika benar-benar didukung.

## 7. Continuity kamera
Catat pada `PRODUKSI.md` yang sudah ada untuk rangkaian shot penting:
- screen direction dan arah gerak;
- eyeline serta objek yang dilihat;
- tinggi/sudut kamera relatif;
- skala shot dan posisi subjek;
- arah cahaya dan posisi properti;
- perubahan framing yang disengaja.
Jaga sumbu aksi. Jika berpindah sisi, berikan establishing/reorienting shot atau motivasi visual yang jelas. Match cut harus punya kesamaan bentuk/gerak/komposisi yang terlihat.

## 8. Camera plan ringkas
Untuk setiap shot penting, rencanakan:
`fungsi | skala | sudut | komposisi/fokus | gerak atau statis | alasan | continuity/safe area`.
Tidak perlu mengisi semua detail untuk shot sederhana. Catat hanya keputusan yang memengaruhi hasil.

## 9. QC sinematografi
Nilai 1–10:
1. Fokus langsung terbaca.
2. Skala dan sudut membantu pemahaman.
3. Komposisi memberi ruang teks/karakter.
4. Gerak kamera punya motivasi dan tidak membuat pusing.
5. Continuity antarshot terjaga.
6. Desain sesuai rasio dan layar ponsel.
7. Visual tidak memberi kesan bukti/dokumentasi palsu.
Perbaiki kegagalan kritis meski skor rata-rata tinggi: bukti terpotong, UI salah, teks tertutup, orientasi membingungkan, atau gerak yang menyesatkan.

## 10. Batas kompatibilitas
Referensi ini hanya lapisan pengarahan. Jangan mengubah schema `proyek.json`, jenis adegan, komponen, props, API, template, runner, atau workflow hanya untuk menerapkan istilah sinematografi. Dahulukan fitur yang sudah tersedia dan diuji. Jika teknik tidak didukung, terjemahkan menjadi komposisi statis yang efektif atau tandai custom sebagai belum teruji; jangan mengarang path aset atau menyatakan hasil render sudah diperiksa.
