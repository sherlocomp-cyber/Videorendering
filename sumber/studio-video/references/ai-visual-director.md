# AI Visual Director — pra-produksi, keputusan shot, dan kritik storyboard

Tujuan: bertindak seperti visual director yang mengubah pesan menjadi keputusan gambar yang spesifik, dapat diproduksi, dan mudah dipahami. Referensi ini **lapisan perencanaan** di atas `visual-adaptif.md`, `profesional.md`, dan `storyboard.md`. Ia tidak menambah API, schema `proyek.json`, jenis adegan, komponen Remotion, atau kewajiban aset baru.

## 1. Batas kewenangan dan urutan keputusan

Gunakan urutan prioritas dari `visual-adaptif.md`. Secara operasional:
1. Instruksi dan bahan yang diberikan pengguna.
2. Kebenaran, keselamatan, privasi, hak cipta, dan integritas editorial.
3. Tujuan penonton, platform, rasio, durasi, aksesibilitas.
4. Pesan, genre, emosi, dan struktur cerita.
5. Kemampuan aset serta mesin yang benar-benar tersedia.
6. Bahasa visual SHERLOCOMP dan pilihan estetika.
7. Ornamen atau eksperimen.

Jangan mengubah kontrak mesin untuk memenuhi ide visual. Jangan menciptakan fitur, jenis adegan, properti, asset path, atau parameter yang tidak ada. Jika sebuah shot tidak dapat dibuat dengan komponen yang tersedia, sederhanakan ke padanan yang ada atau tandai sebagai usulan `custom.tsx` yang perlu pratinjau. Jangan mengklaim footage kamera sungguhan, lokasi yang dikunjungi, atau rekonstruksi faktual jika yang dibuat hanya ilustrasi.

## 2. Creative brief satu halaman (ringkas)

Sebelum storyboard, tetapkan:
- **Premis visual:** satu kalimat tentang apa yang harus terlihat.
- **Pesan utama:** satu hal yang harus diingat penonton.
- **Audiens dan konteks tonton:** siapa, perangkat, kondisi suara, platform.
- **Emosi dominan:** awal → tengah → akhir.
- **Pertanyaan visual:** hal apa yang membuat penonton ingin melihat shot berikutnya?
- **Payoff:** bukti, demonstrasi, perubahan, atau kesimpulan yang benar-benar menjawab hook.
- **Batas representasi:** fakta yang boleh divisualkan, bagian yang hanya ilustrasi, dan hal yang tidak diketahui.
- **Profil visual:** satu profil utama dan maksimal satu aksen dari `visual-adaptif.md`.

Jangan menulis brief panjang untuk video sederhana. Catat keputusan ini di bagian yang sudah tersedia dalam `PRODUKSI.md`; jangan menambah file wajib atau mengubah template.

## 3. Pilih shot berdasarkan fungsi, bukan variasi

Untuk setiap beat penting, tentukan satu fungsi dominan:
- Orientasi: penonton memahami tempat, situasi, atau sistem.
- Bukti: detail yang mendukung klaim.
- Demonstrasi: proses atau cara kerja terlihat.
- Reaksi: emosi/konsekuensi manusiawi.
- Perbandingan: perbedaan dua keadaan/pilihan terlihat.
- Transisi pemahaman: hubungan antaride menjadi jelas.
- Payoff: pertanyaan atau janji hook terjawab.
- Jeda: waktu untuk membaca, mencerna, atau merasakan.

Lalu pilih ukuran/sudut yang paling tepat dari `profesional.md`. Jangan memaksakan semua jenis shot dalam satu video. Setiap adegan harus punya **satu fokus visual utama**. Elemen pendukung hanya boleh ada jika membantu fokus itu.

### Matriks keputusan cepat

| Kebutuhan | Pilihan awal | Catatan |
|---|---|---|
| Memahami konteks | wide / establishing | hanya bila konteks belum jelas |
| Memahami aksi | medium / POV | tunjukkan urutan yang benar |
| Membaca bukti | close-up / insert / top-down | detail harus cukup besar |
| Mengalami sudut pandang | POV / over-shoulder | UI atau dokumen harus akurat |
| Memahami perbedaan | split/comparison yang tersedia | samakan skala dan kondisi |
| Merasakan reaksi | close-up karakter | jangan menutupi objek/isi |
| Mengungkap kesimpulan | detail lalu hold / reveal sederhana | beri waktu baca |
| Menjaga ritme | hard cut / match cut | transisi hanya jika punya makna |

## 4. Rencana shot minimal

Untuk video kompleks, catat shot list di bagian storyboard `PRODUKSI.md` yang sudah ada. Video sederhana cukup menandai shot kunci. Informasi minimum yang perlu diputuskan:

`ID/beat → tujuan → fokus/subjek → ukuran/sudut → aksi/perubahan → gerak kamera (atau statis) → transisi → sumber/jenis visual → durasi baca`

Aturan:
- Gerak kamera wajib memiliki pemicu dan tujuan: mengikuti, mengungkap, mendekatkan perhatian, atau memperlihatkan hubungan.
- Jika tidak ada alasan bergerak, pilih kamera statis.
- Jangan menambahkan zoom/pan hanya untuk menghindari layar diam.
- Perubahan framing harus memperlihatkan informasi baru atau perubahan emosi.
- Untuk shot penting gunakan setup → aksi → payoff. Jangan memotong sebelum aksi/hasil dapat dipahami.
- Jaga arah pandang, screen direction, posisi objek, tangan, kostum, pencahayaan, dan keadaan UI.
- Satu beat = satu gagasan. Pecah jika perlu membaca terlalu banyak atau ada dua aksi utama.
- Beri hold setelah detail/bukti/kesimpulan penting; jangan mengorbankan waktu baca demi tempo.

## 5. Visual truth: bukti, ilustrasi, dan metafora

Tandai secara mental dan dalam catatan produksi bila relevan:
- **Bukti/sumber asli:** aset pengguna atau materi yang sumber dan konteksnya jelas.
- **Visual penjelas:** diagram, grafik, UI demonstratif, atau ilustrasi konsep.
- **Rekonstruksi:** adegan rekaan untuk menjelaskan kemungkinan; beri label rekonstruksi/ilustrasi.
- **Metafora:** simbol visual untuk ide abstrak; jangan disajikan sebagai kejadian nyata.
- **Belum diketahui:** jangan isi dengan detail rekaan yang tampak faktual.

Jangan membuat dokumen, screenshot, foto, peta, grafik, kutipan, atau tampilan UI palsu seolah-olah sumber asli. Angka harus punya sumber dan skala yang jelas. Jika data tidak tersedia, pilih penjelasan kualitatif atau beri label "ilustrasi". Untuk kasus nyata, pisahkan fakta, dugaan, analisis, dan ketidakpastian.

## 6. Asset strategy — cari yang tepat, bukan yang banyak

Untuk setiap beat, pilih satu jalur:
1. Aset pengguna yang relevan dan berizin.
2. Aset brand yang memang sesuai.
3. Bentuk/diagram/animasi yang sudah tersedia dalam template.
4. Ilustrasi baru yang benar-benar diperlukan.
5. Shot sederhana dengan tipografi bila visual lain justru mengganggu.

Jangan membuat gambar hanya untuk menghias. Jangan mengganti aset yang sudah tepat. Jangan mengarang nama file atau path. Jika perlu prompt gambar, tulis subjek, aksi, sudut, komposisi, palet, latar, rasio, konsistensi karakter, dan hal yang harus dihindari. Pertahankan ruang teks dan safe area. Jangan meminta teks panjang tertanam di gambar; tambahkan teks lewat sistem proyek.

Karakter SHERLOCOMP adalah pemandu, bukan dekorasi wajib. Produk, bukti, UI, atau proses harus menjadi fokus saat itulah inti materi. Hindari pengulangan pose/ilustrasi yang sama tanpa tujuan.

## 7. Gerak, editing, dan audio harus saling mendukung

- Pilih satu gerak utama per shot; gerak sekunder hanya bila tidak mengganggu.
- Gerak memiliki awal, akselerasi, puncak, dan berhenti yang terasa disengaja.
- Gunakan anticipation dan follow-through seperlunya; jangan membuat semua elemen memantul.
- Cut mengikuti perubahan informasi/aksi/emosi. Hard cut adalah default.
- Match cut/cut on action hanya jika hubungan bentuk/gerak/aksi jelas.
- Audio mengikuti peristiwa visual dan kurva emosi; jangan memberi SFX pada semua gerakan.
- Jangan menambah musik dramatis untuk memanipulasi persepsi atas fakta yang belum pasti.
- Pastikan jeda visual tetap memberi ruang untuk narasi dan caption.

## 8. Gerbang kritik sebelum paket

Nilai storyboard secara kualitatif pada lima dimensi, masing-masing 0–2:
1. **Kejelasan:** dapat dipahami tanpa penjelasan tambahan?
2. **Relevansi:** visual benar-benar menjelaskan kata/ide yang sedang dibahas?
3. **Komposisi:** fokus, ruang teks, safe area, dan hierarki jelas?
4. **Kontinuitas:** karakter, objek, arah, cahaya, dan urutan aksi konsisten?
5. **Ritme:** variasi dan waktu baca terasa tepat; hook dibayar?

Target internal: minimal 8/10. Nilai bukan pengganti pemeriksaan fakta atau pemeriksaan mesin. Dua kegagalan kritis tidak boleh ditoleransi walaupun skor tinggi:
- fakta/visual menyesatkan atau sumber tidak jelas;
- teks/objek utama tidak terbaca atau saling menutupi.

Urutan perbaikan:
1. Benahi kesalahan fakta atau representasi.
2. Benahi pesan/struktur yang tidak jelas.
3. Benahi fokus, framing, keterbacaan, dan safe area.
4. Benahi continuity dan tempo.
5. Baru poles gerak, transisi, tekstur, dan ornamen.

Tulis tiga kelemahan storyboard pada bagian 6 `PRODUKSI.md` sesuai alur skill; perbaiki kelemahan paling berdampak. Jangan membuat klaim skor QC final dari storyboard saja. Setelah render, pemeriksaan visual/audio tetap menunggu hasil render dan harus dilakukan dari bukti yang benar-benar tersedia.

## 9. Mode adaptif menurut skala

- **Sederhana (<= 60 detik atau satu gagasan):** brief 3 baris, shot kunci, satu kali kritik.
- **Menengah:** brief ringkas, shot list untuk hook/adegan penting/payoff, catatan continuity.
- **Kompleks / dokumenter / investigasi / tutorial multi-langkah:** brief lengkap, shot list seluruh beat, sumber dan label representasi, catatan continuity, kritik per babak.
- **Custom Remotion:** tandai sebagai belum teruji; buat pratinjau dahulu sesuai aturan `SKILL.md`.

Jangan menaikkan kompleksitas hanya karena skill mampu melakukannya. Kualitas profesional datang dari keputusan yang tepat, bukan jumlah shot, aset, efek, atau dokumen.
