# Intelligent Typography & Motion Graphics Engine

Tujuan: menjadikan teks, angka, diagram, dan grafis bergerak sebagai bagian dari penceritaan visual. Teks harus membantu penonton memahami isi, bukan sekadar menjadi ornamen. Panduan ini tidak mengasumsikan bahwa semua efek atau API tersedia di template.

## 1. Prinsip editorial

Urutan prioritas:
1. Akurasi informasi dan keterbacaan.
2. Hierarki informasi dan pemahaman penonton.
3. Konsistensi brand dan kontinuitas antaradegan.
4. Ritme serta hubungan dengan narasi/audio.
5. Dekorasi dan eksperimen motion.

Satu layar sebaiknya memiliki satu pesan utama. Pecah informasi padat menjadi beberapa beat daripada mengecilkan font atau menumpuk semua teks.

## 2. Tipografi dengan peran yang jelas

Tetapkan peran:
- Headline: pesan utama atau pertanyaan yang memancing perhatian.
- Subheadline: konteks singkat.
- Body: penjelasan yang benar-benar diperlukan.
- Label: nama objek, kategori, atau penanda.
- Data: angka, satuan, sumber, dan periode.
- Caption/subtitle: ucapan atau aksesibilitas.

Pertahankan font brand yang telah ditetapkan di `SKILL.md` dan referensi gaya. Jangan mengganti font global atau menambah font eksternal tanpa kebutuhan dan pemeriksaan lisensi/dukungan runtime.

## 3. Aturan keterbacaan

- Hormati standar ukuran minimum yang sudah ditetapkan di `SKILL.md`; jangan menurunkannya untuk memaksa teks masuk.
- Pastikan kontras cukup pada latar terang dan gelap.
- Gunakan line length, leading, margin, dan jarak antarkelompok yang nyaman.
- Hindari ALL CAPS untuk kalimat panjang, font dekoratif untuk informasi, dan terlalu banyak bobot/ukuran dalam satu layar.
- Jaga teks jauh dari tepi, area kontrol platform, serta wajah/objek penting.
- Periksa pada ukuran ponsel sebenarnya dan pada kedua rasio target bila proyek multi-format.
- Subtitle harus sinkron, tidak menutupi bukti/diagram, dan memiliki pemenggalan frasa yang alami.
- Jangan menampilkan teks hanya dengan warna; sertakan label, ikon, bentuk, atau pola bila makna perlu dibedakan.

## 4. Kinetic typography

Setiap gerak teks harus memiliki alasan:
- Reveal untuk memperkenalkan istilah atau jawaban.
- Emphasis untuk menyorot satu kata/angka penting.
- Sequential build untuk menjelaskan urutan.
- Tracking/reveal garis untuk menuntun pembacaan bila sesuai.
- Counter hanya untuk angka dengan nilai, satuan, dan konteks yang benar.
- Highlight mengikuti narasi hanya jika timing kata/frasa tersedia dan telah diverifikasi.

Hindari animasi huruf per huruf yang lambat, bouncing berlebihan, rotasi acak, glitch dekoratif, dan gerak terus-menerus yang mengganggu membaca. Beri waktu hold setelah animasi masuk agar informasi sempat dipahami.

## 5. Motion graphics dan infografis

Pilih representasi sesuai hubungan informasi:
- Timeline untuk urutan waktu.
- Flow/process untuk tahapan.
- Comparison untuk perbedaan.
- Bar/line untuk tren numerik dengan skala dan sumber jelas.
- Map hanya bila lokasi relevan dan sumbernya memadai.
- Callout untuk menunjuk detail.
- Diagram relasi untuk hubungan sebab-akibat hanya jika sumber mendukungnya.

Aturan:
- Jangan membuat grafik angka tanpa data, satuan, rentang, dan sumber yang jelas.
- Jangan memotong sumbu atau mengubah skala sehingga menyesatkan.
- Label harus melekat jelas pada elemen yang dirujuk.
- Animasi data harus mempertahankan nilai final yang benar; jangan mengubah angka untuk dramatisasi.
- Gunakan satu gaya garis, ikon, radius, dan ketebalan stroke secara konsisten.
- Pastikan diagram tetap bisa dipahami ketika gerakan berhenti.

## 6. Timing dan hubungan dengan audio

- Susun urutan: konteks → istilah/visual masuk → penekanan → hold → transisi.
- Sinkronkan emphasis dengan kata/frasa atau beat audio yang benar-benar diketahui.
- Jika timestamp tidak tersedia, gunakan estimasi konservatif lalu tandai perlu preview; jangan mengarang presisi lip-sync.
- Hindari menampilkan terlalu banyak label sekaligus.
- Jangan membuat subtitle, headline, dan callout bersaing pada saat yang sama.
- Sediakan hold yang cukup untuk angka, nama, istilah baru, dan instruksi.

## 7. Konsistensi lintas format

- Rancang komposisi sesuai rasio keluaran; jangan hanya mengecilkan versi horizontal untuk vertikal.
- Tetapkan safe area dan posisi subtitle sesuai platform.
- Pastikan angka/diagram tidak terpotong saat crop atau reframe.
- Untuk versi 9:16, utamakan satu kolom dan hierarki vertikal; untuk 16:9, gunakan ruang horizontal dengan disiplin.
- Jika satu desain tidak dapat diadaptasi tanpa kehilangan keterbacaan, buat komposisi terpisah dengan konten yang sama.

## 8. Batas implementasi

- Audit template/komponen yang ada sebelum memilih animasi.
- Gunakan hanya properti, komponen, font, dan efek yang benar-benar tersedia.
- Jangan menciptakan key `proyek.json`, prop Remotion, API, aset, atau jenis adegan baru tanpa perubahan implementasi terpisah.
- Jika animasi memerlukan custom code, tandai sebagai usulan belum teruji dan minta preview render sebelum menganggapnya siap.
- Jangan menambahkan file proyek wajib; catat keputusan penting di `PRODUKSI.md` yang sudah ada.

## 9. Typography & motion graphics QC

Periksa:
1. Pesan utama terbaca dalam tiga detik pertama layar.
2. Tidak ada tabrakan teks, subtitle, karakter, diagram, dan safe area.
3. Font dan hierarki sesuai brand.
4. Ejaan, angka, satuan, nama, serta sumber benar.
5. Animasi tidak mengganggu pembacaan; ada hold yang cukup.
6. Grafik memiliki label, skala, konteks, dan sumber.
7. Komposisi tetap terbaca pada ponsel dan rasio target.
8. Frame diam tetap menyampaikan informasi.
9. Tidak ada flicker, clipping, overlap, atau gerakan yang membuat pusing.

Kegagalan kritis—angka salah, label salah, teks tertutup/terpotong, grafik menyesatkan, atau subtitle tidak terbaca—wajib diperbaiki.
