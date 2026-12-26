# Intelligent Audio & Sound Design Engine — audio yang bercerita

Tujuan: menyatukan narasi, musik, suasana, SFX, jeda, dan ritme visual menjadi satu pengalaman. Audio harus membantu penonton memahami dan merasakan cerita; bukan sekadar membuat setiap detik terdengar ramai. Ini adalah lapisan pengarahan dan QC yang memakai kemampuan audio yang sudah ada, bukan mesin audio baru.

## 1. Urutan prioritas audio

Urutan keputusan saat elemen audio bertabrakan:
1. **Narasi/informasi penting** harus dapat dipahami.
2. **Makna dan emosi adegan** menentukan apakah musik, suasana, atau hening dibutuhkan.
3. **Aksi visual** menentukan apakah SFX relevan dan kapan muncul.
4. **Identitas musik** menjaga kesatuan video, tetapi tidak boleh mengalahkan tiga hal di atas.

Jika ragu, kurangi lapisan. Hening yang disengaja lebih baik daripada musik dan efek yang terus-menerus.

## 2. Peta audio per babak

Isi peta emosi di `PRODUKSI.md` bagian 3. Gunakan peta berikut sebagai titik awal, bukan aturan kaku:

| Babak/fungsi | Pilihan awal | Tujuan | Catatan pengarahan |
|---|---|---|---|
| Hook / misteri | `musik-misteri` | memancing rasa ingin tahu | jangan menutupi kalimat pembuka; hindari ledakan suara tanpa alasan |
| Penyelidikan / penjelasan | `musik-investigasi` | memberi gerak dan rasa progres | ritme stabil; beri ruang untuk detail dan instruksi |
| Tebakan / ketidakpastian | `musik-tegang` atau `hening` | membangun antisipasi | jeda sebelum jawaban sering lebih kuat daripada menaikkan musik |
| Pengungkapan / deduksi | `musik-klimaks` | memberi payoff emosional | sinkronkan aksen dengan informasi yang benar-benar terungkap |
| Penutup / lega | `musik-klimaks` atau suasana tenang | menutup cerita | turunkan intensitas agar jawaban dan CTA tetap jelas |

Pilih musik berdasarkan fungsi adegan, bukan hanya jenis adegan. Musik otomatis template adalah titik awal; override hanya bila perubahan emosi memang diperlukan.

## 3. Narasi adalah pusat campuran

- Pastikan naskah terdengar alami saat dibaca keras: kalimat pendek, satu gagasan per napas, angka/nama mudah diucapkan.
- Jangan menaruh fakta penting tepat di atas SFX tajam, transisi dramatis, atau puncak musik.
- Sisakan ruang sebelum/selepas kalimat penting. Jeda bukan ruang kosong yang harus selalu diisi.
- Bila narasi sudah mengandung musik, tetapkan `"musik": null` agar musik tidak bertumpuk.
- Bila narasi tidak tersedia dan pengguna akan menambahkan lagu di aplikasi sosial, gunakan `"musik": null` sesuai kebutuhan; jangan memaksakan skor bawaan.
- Caption membantu penonton tanpa suara, tetapi tidak menggantikan kejelasan narasi.

### Batas teknis campuran yang perlu diketahui

Pada implementasi yang diperiksa, `scripts/suara.py` merangkai musik dan suasana per rentang adegan, menerapkan fade masuk/keluar, lalu mencampurnya. Saat `narasi` terisi, level musik/suasana dikalikan faktor lebih rendah daripada proyek tanpa narasi. Selain itu `scripts/render.py` memakai sidechain compression: bila ada narasi, musik dan suasana otomatis merunduk saat narator bicara. Bila narasi masih tertutup, sederhanakan musik, pilih bagian lebih tenang, atau tandai kebutuhan perbaikan mesin sebagai usulan terpisah—jangan mengarang properti JSON.

## 4. Musik: kontinuitas, transisi, dan kontras

- Musik dan suasana di tingkat proyek menjadi nilai awal. Nilai pada adegan berlaku terus sampai diganti; rencanakan titik pergantian secara eksplisit.
- Gunakan `"musik": "otomatis"` untuk kembali ke pemilihan otomatis setelah override adegan.
- `"musik": "hening"` mematikan musik; `"musik": null` pada tingkat proyek berarti tanpa musik.
- Pilih satu identitas musik dominan untuk satu babak. Hindari berpindah trek hanya untuk setiap cut visual.
- Pergantian trek sebaiknya terjadi pada perubahan babak, perubahan emosi, atau payoff—bukan karena setiap adegan harus punya musik berbeda.
- Gunakan fade bawaan yang sudah ada; jangan menambahkan asumsi tentang parameter durasi fade atau properti proyek baru.
- Perhatikan transisi musik di batas adegan: jangan sampai pergantian memotong nada/frasanya secara terasa kasar. Bila perlu, ubah titik pergantian storyboard atau pertahankan trek lebih lama.

## 5. Suasana (ambience)

Suasana adalah ruang akustik, bukan musik kedua. Gunakan hanya bila lokasi/keadaan cerita mendapat manfaat nyata: `malam`, `hujan`, atau `perapian`.

- Pilih maksimal satu suasana dominan pada satu waktu.
- Suasana harus berada di bawah narasi dan tidak boleh membuat video terasa bising.
- Jangan menambahkan hujan/perapian hanya karena estetika detektif; harus cocok dengan tempat atau emosi adegan.
- Matikan suasana saat visual membutuhkan fokus atau ketika teksturnya tidak relevan.

## 6. SFX: sebab, aksi, akibat

SFX hanya dipakai untuk menegaskan kejadian yang terlihat atau momen editorial yang bermakna. Aset bawaan yang teridentifikasi: `kaca`, `ketik`, `stempel`, `langkah`, `jam`, `ketuk`, `kertas`, `petunjuk`, `terungkap`.

| SFX | Momen yang cocok | Hindari |
|---|---|---|
| `kaca` | sorotan/detail ditemukan | setiap kali kamera mendekat |
| `ketik` | pesan/teks sedang diketik | teks biasa yang hanya muncul |
| `stempel` | keputusan, status, atau berkas disahkan | klaim yang belum terbukti |
| `langkah` | karakter benar-benar berjalan | adegan diam |
| `jam` | hitung mundur atau tekanan waktu | semua adegan tegang |
| `ketuk` | ketukan/permintaan perhatian yang terlihat | sebagai pengisi setiap cut |
| `kertas` | berkas, catatan, atau dokumen bergerak | semua perpindahan adegan |
| `petunjuk` | petunjuk penting ditemukan | setiap bullet muncul |
| `terungkap` | reveal utama atau hook yang memang mengejutkan | setiap judul atau transisi |

Batas template: maksimal satu `sfx` per adegan. `sfxTunda` adalah waktu tunda dalam detik pada adegan; gunakan hanya bila perlu menyelaraskan efek dengan aksi. Jangan menumpuk beberapa SFX dengan mengakali batas ini.

## 7. Sinkronisasi audio-visual

Untuk setiap momen audio penting, pastikan ada pemicu visual atau alasan editorial:
- SFX terjadi saat aksi/objek yang sesuai terlihat, bukan sebelum penonton tahu sebabnya.
- Musik berubah pada pergantian babak atau emosi yang terlihat.
- Hening dimulai sebelum momen menebak/reveal, bukan sesudah jawabannya muncul.
- Aksen klimaks jatuh pada informasi/payoff, bukan sekadar pergantian shot.
- Jika animasi harus terbaca, jangan menutupi suara instruksi atau detail narasi dengan efek.

Gunakan tabel storyboard yang sudah ada (`waktu`, `tujuan`, `layar dan narasi`, `gerak dan transisi`) dan peta emosi bagian 3 `PRODUKSI.md`; tidak perlu membuat file audio-plan baru.

## 8. Audio QC

Sebelum paket, lakukan pemeriksaan editorial berdasarkan naskah, timeline, dan aset yang tersedia:
1. Narasi: kalimat tidak terlalu rapat; nama, angka, dan istilah jelas; tidak ada bagian yang memerlukan napas mustahil.
2. Hierarki: narasi paling penting; musik dan ambience mendukung; SFX tidak mengejutkan tanpa alasan.
3. Kontinuitas: perubahan trek/suasana punya motivasi; tidak ada perubahan mendadak yang tidak disengaja.
4. Timing: SFX selaras dengan aksi; jeda memberi waktu berpikir; payoff tidak tertutup efek.
5. Penggunaan aset: hanya nama aset yang benar-benar tersedia/diizinkan; jangan menciptakan nama file atau properti baru.
6. Master: bila laporan render menyediakan pengukuran audio, baca hasilnya dan tindak lanjuti peringatan; jangan menganggap angka teknis membuktikan campuran terdengar bagus.
7. Dengarkan hasil render bila file audio/video tersedia. Tanpa hasil yang dapat didengar, statusnya **rencana audio diperiksa; QC dengar final belum dilakukan**.

Jangan mengklaim sudah mendengar audio, mengukur loudness, mengecek clipping, atau memastikan narasi tidak tertutup jika belum ada hasil audio/laporan yang mendukungnya.

## 9. Batas kompatibilitas

Panduan ini tidak menambahkan:
- properti atau schema `proyek.json`;
- jenis adegan, komponen, API, parameter volume, atau sistem ducking baru;
- nama musik/SFX selain aset yang telah diverifikasi;
- file wajib baru dalam folder proyek;
- perubahan skrip audio, aset, runner, cache, workflow, atau mesin render.

Jika fitur seperti pengaturan ducking, kontrol volume per SFX, EQ narasi, atau mixing bus terpisah diperlukan, ajukan sebagai perubahan mesin tersendiri. Periksa kode aktual, buat rencana migrasi kompatibel, dan uji regresi sebelum mengklaim tersedia.
