# Intelligent Color Grading & Visual Finishing Engine

Tujuan: menjaga warna, kontras, tonalitas, dan hasil akhir antarscene tetap konsisten serta mendukung cerita. Panduan ini adalah keputusan editorial untuk kemampuan visual yang benar-benar tersedia pada template; bukan klaim color-science pipeline, LUT engine, atau grading node profesional bila implementasinya tidak ada.

## 1. Urutan prioritas

Jika keputusan finishing bertentangan, ikuti urutan:
1. Kebenaran visual, keterbacaan, aksesibilitas, dan integritas sumber.
2. Instruksi eksplisit pengguna dan kebutuhan platform.
3. Konsistensi antarshot serta identitas visual proyek.
4. Mood genre dan emosi cerita.
5. Eksperimen estetika, grain, glow, vignette, atau efek dekoratif.

Jangan mengorbankan keterbacaan teks, warna identitas produk, warna kulit, atau kejelasan bukti demi tampilan dramatis.

## 2. Tetapkan color intent

Sebelum finishing, tetapkan secara ringkas:
- Mood utama (netral, hangat, dingin, tegang, optimistis, atau lainnya).
- Warna dominan dan satu aksen pendukung.
- Elemen yang harus mempertahankan warna akurat (produk, UI, dokumen, grafik, kulit, logo).
- Perubahan warna yang memang menandai babak atau perubahan emosi.
- Target platform dan kondisi tontonan utama (terutama layar ponsel).

Gunakan satu arah warna utama untuk satu video. Pergeseran palet hanya jika ada alasan cerita atau perbedaan lokasi/waktu yang jelas.

## 3. Konsistensi warna dan kontinuitas

- Samakan persepsi exposure, white balance, saturasi, kontras, dan temperatur antarshot yang berada dalam lokasi/waktu sama.
- Jangan membuat latar atau properti berubah warna secara tidak sengaja di antara potongan.
- Pertahankan warna brand SHERLOCOMP: kertas terang, tinta, merah tua, dan hijau tua sesuai referensi estetika yang sudah ada.
- Hijau untuk status benar dan merah untuk peringatan hanya digunakan sesuai makna, bukan dekorasi.
- Warna produk, tombol UI, grafik, dokumen, seragam, dan bukti tidak boleh diubah jika perubahan dapat menyesatkan.
- Jika sumber visual memiliki warna yang tidak diketahui atau kualitas rendah, jangan mengarang detail warna seolah faktual.

## 4. Tonal hierarchy

Periksa urutan terang-gelap:
- Fokus utama harus terbaca pertama.
- Informasi sekunder tetap terlihat tanpa bersaing.
- Highlight tidak boleh kehilangan detail penting.
- Shadow tidak boleh menenggelamkan bukti, wajah, atau teks.
- Kontras teks mengikuti standar keterbacaan yang sudah ada; jangan menurunkannya demi mood.
- Hindari crushed blacks, clipped highlights, saturasi berlebihan, dan kontras keras yang membuat detail hilang.

Jangan menambahkan overlay gelap/terang secara global bila hanya satu elemen yang perlu dikoreksi. Pilih koreksi paling lokal dan sederhana yang didukung template.

## 5. Skin tone, aset, dan warna bermakna

- Jaga warna kulit karakter tetap wajar dan konsisten antarscene; jangan mengasumsikan warna kulit sebagai indikator emosi, karakter, atau identitas.
- Pertahankan transparansi dan tepi aset PNG/WebP; grading tidak boleh menghasilkan halo atau fringe yang mengganggu.
- Jangan memberi tint pada foto bukti, screenshot, dokumen, atau UI sehingga isi tampak berbeda dari sumber.
- Ilustrasi dan rekonstruksi boleh memiliki treatment artistik, tetapi statusnya harus jelas dan tidak menyerupai bukti asli.
- Periksa logo, teks kecil, ikon status, serta warna grafik setelah komposisi selesai.

## 6. Texture dan finishing: hemat dan terarah

Grain, vignette, glow, bloom, blur, sharpen, chromatic aberration, dan halation bukan tanda otomatis kualitas sinematik.
- Gunakan hanya jika efek tersedia, mendukung profil visual, dan tidak mengurangi detail.
- Grain harus halus dan tidak mengotori teks atau diagram.
- Vignette tidak boleh menggelapkan informasi di tepi atau membuat tampilan seperti terowongan.
- Glow/bloom tidak boleh menghapus batas objek atau teks.
- Sharpening tidak boleh menghasilkan ringing/halo.
- Hindari chromatic aberration dan distorsi pada konten edukasi, tutorial, UI, dan bukti.
- Jika template tidak menyediakan efek, jangan menciptakan properti/API baru hanya untuk menirunya.

## 7. Perbedaan format dan layar

- Desain vertikal 9:16 harus tetap terbaca pada ponsel dengan brightness rendah maupun tinggi.
- Periksa hasil pada ukuran tampilan kecil, bukan hanya kanvas besar.
- Pastikan teks, logo, caption, dan detail penting tidak hilang karena safe area atau crop.
- Jangan mengandalkan detail halus, gradasi tipis, atau perbedaan warna yang sulit dibedakan.
- Pertahankan kontras dan makna warna untuk penonton dengan gangguan persepsi warna; sertakan label/ikon/teks, jangan mengandalkan warna saja.

## 8. Finishing plan ringkas

Catat keputusan yang penting pada bagian konsep/QC `PRODUKSI.md` yang sudah ada:
`mood | palet | elemen warna-akurat | aturan continuity | efek yang diizinkan | risiko keterbacaan`.

Untuk proyek sederhana cukup satu baris. Untuk proyek panjang, catat perubahan palet per babak/lokasi. Jangan membuat file wajib baru.

## 9. QC visual finishing

Periksa:
1. Konsistensi warna antarshot yang berkesinambungan.
2. Fokus utama tetap memiliki hierarki tonal.
3. Detail highlight dan shadow tidak hilang.
4. Teks, grafik, UI, bukti, logo, dan warna produk tetap akurat.
5. Skin tone dan aset karakter konsisten.
6. Tidak ada halo, fringe, banding, grain berlebihan, atau artefak efek.
7. Tampilan tetap jelas pada layar ponsel dan rasio target.
8. Treatment warna mendukung mood tanpa menyesatkan fakta.

Kegagalan kritis—teks tak terbaca, warna bukti/UI berubah, detail penting hilang, atau kontinuitas warna patah—wajib diperbaiki meski nilai rata-rata tinggi.

## 10. Batas implementasi

- Audit komponen/template yang benar-benar tersedia sebelum mengusulkan koreksi teknis.
- Jangan menganggap LUT, scopes, vectorscope, waveform, per-channel grading, HDR, atau 10-bit pipeline tersedia tanpa bukti implementasi.
- Jika hanya tersedia warna elemen/overlay sederhana, gunakan sebagai keputusan desain dan jangan menyebutnya grading profesional penuh.
- Teknik custom harus diberi label belum teruji dan melalui preview sebelum dipakai.
- Panduan ini tidak menambah schema `proyek.json`, properti, jenis adegan, API, aset, file wajib, atau perubahan mesin render.
