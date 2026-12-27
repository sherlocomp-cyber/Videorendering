# Aset tutorial HP dan laptop

Dipakai untuk prompt tutorial SHERLOCOMP (HP-001..100, LAPTOP-001..100). Semua gambar vektor di `src/perangkat.tsx`.

- `ilustrasi`: nama di kolom Ilustrasi, pasang di adegan `langkah`, poin, atau thumbnail.
- `{"jenis":"ponsel"|"laptop","teks":...,"layar":[{"judul":"Setelan","menu":["Baterai"],"ketuk":1}]}`: 1-3 layar, 1-4 menu.
- `{"jenis":"tombol","teks":...,"tombol":["Win","V"],"hasil":"Riwayat clipboard terbuka"}`: 1-3 tombol.
- Nama menu harus diverifikasi (beda merek/versi). `ponsel`/`laptop` hanya bila topiknya memang lewat menu; topik fisik (baterai kembung, ketumpahan air) cukup ilustrasi.

## HP

| No | Topik | Ilustrasi | Peragaan |
|---|---|---|---|
| HP-001 | Cari aplikasi paling boros baterai | hp-baterai, gigi | ponsel |
| HP-002 | Batasi pengisian 80% agar baterai awet | hp-baterai, charger | ponsel |
| HP-003 | Cek kesehatan baterai HP | hp-baterai, cek | ponsel |
| HP-004 | HP panas saat dicas | hp-panas, charger | ponsel |
| HP-005 | Baterai kembung | hp-baterai, silang | ponsel |
| HP-006 | Pilih charger yang cocok | charger, hp-baterai | ponsel |
| HP-007 | Mode hemat daya saat darurat | hp-baterai, jam | ponsel |
| HP-008 | Mitos vs fakta cas semalaman | charger, seru | ponsel |
| HP-009 | Memori penuh padahal aplikasi sudah dihapus | hp, sampah | ponsel |
| HP-010 | Bersihkan media WhatsApp dengan aman | sampah, hp | ponsel |
| HP-011 | Pindahkan foto ke komputer lewat kabel | hp, laptop | ponsel |
| HP-012 | Arsipkan aplikasi jarang dipakai | berkas, awan | ponsel |
| HP-013 | Hapus foto ganda dan buram | hp-foto, sampah | ponsel |
| HP-014 | Kosongkan folder unduhan | unduh, sampah | ponsel |
| HP-015 | Kompres video sebelum dikirim | hp-foto, unduh | ponsel |
| HP-016 | Pilih microSD asli | microsd, cek | ponsel |
| HP-017 | Aktifkan verifikasi dua langkah WhatsApp | perisai, hp-kunci | ponsel |
| HP-018 | Periksa perangkat tertaut WhatsApp | qr, perisai | ponsel |
| HP-019 | Kenali APK penipuan berkedok undangan | hp-retak, seru | ponsel |
| HP-020 | Audit izin aplikasi | hp-kunci, mikrofon | ponsel |
| HP-021 | Kunci SIM dengan PIN | simcard, kunci | ponsel |
| HP-022 | Siapkan Temukan Perangkat Saya | lokasi, hp | ponsel |
| HP-023 | HP hilang: satu jam pertama | hp, seru | ponsel |
| HP-024 | Amankan akun Google dengan passkey | perisai, kunci | ponsel |
| HP-025 | Sembunyikan isi notifikasi di layar kunci | hp-notif, hp-kunci | ponsel |
| HP-026 | Sematkan aplikasi saat HP dipinjam | hp-kunci, hp | ponsel |
| HP-027 | Cek nomor dan tautan mencurigakan | seru, kaca | ponsel |
| HP-028 | Hapus total data sebelum menjual HP | sampah, hp | ponsel |
| HP-029 | Cek HP bekas sebelum membeli | kaca, hp | ponsel |
| HP-030 | Cadangkan seluruh HP ke akun Google | awan, hp | ponsel |
| HP-031 | Cadangkan chat WhatsApp terenkripsi | awan, perisai | ponsel |
| HP-032 | Simpan kontak agar tak hilang | awan, orang | ponsel |
| HP-033 | Pulihkan foto terhapus | sampah, hp-foto | ponsel |
| HP-034 | Pindah ke HP baru tanpa kehilangan data | hp, awan | ponsel |
| HP-035 | Pindah dari Android ke iPhone | hp, unduh | ponsel |
| HP-036 | Siapkan pemulihan akun Google | kunci, surat | ponsel |
| HP-037 | Atur warisan digital | orang, kunci | ponsel |
| HP-038 | Cek pemakaian kuota | wifi, kaca | ponsel |
| HP-039 | Hemat kuota saat video call | wifi, hp | ponsel |
| HP-040 | Bagikan WiFi lewat kode QR | qr, wifi | ponsel |
| HP-041 | Jadikan HP hotspot yang aman | wifi, perisai | ponsel |
| HP-042 | Sinyal ada tapi internet mati | wifi, silang | ponsel |
| HP-043 | Blokir iklan dan situs berbahaya dengan DNS privat | perisai, wifi | ponsel |
| HP-044 | Aktifkan panggilan WiFi | wifi, hp | ponsel |
| HP-045 | Bersihkan dan atur kamera agar foto tajam | hp-foto, kaca | ponsel |
| HP-046 | Foto dokumen rapi seperti hasil scanner | hp-foto, berkas | ponsel |
| HP-047 | Foto produk jualan dengan cahaya jendela | hp-foto, target | ponsel |
| HP-048 | Rekam video dengan suara jernih | mikrofon, hp-foto | ponsel |
| HP-049 | Foto malam tanpa buram | hp-foto, bintang | ponsel |
| HP-050 | Rekam video stabil tanpa tripod | hp-foto, hp | ponsel |
| HP-051 | Salin teks dari foto | hp-foto, kaca | ponsel |
| HP-052 | Hapus lokasi dari foto sebelum dibagikan | hp-foto, lokasi | ponsel |
| HP-053 | Ketik dengan suara bahasa Indonesia | mikrofon, hp | ponsel |
| HP-054 | Buat pintasan teks otomatis | keyboard, hp | ponsel |
| HP-055 | Gunakan riwayat papan klip | berkas, hp | ponsel |
| HP-056 | Terjemahkan offline | buku, unduh | ponsel |
| HP-057 | Tanda tangani PDF di HP | berkas, cek | ponsel |
| HP-058 | Gabungkan foto menjadi satu PDF | hp-foto, berkas | ponsel |
| HP-059 | Jadwalkan pesan | hp-notif, jam | ponsel |
| HP-060 | Pengingat berbasis lokasi | lokasi, hp-notif | ponsel |
| HP-061 | Layar terbagi dua | hp, berkas | ponsel |
| HP-062 | Ketuk belakang HP untuk pintasan | hp, target | ponsel |
| HP-063 | Otomatisasi mode tidur dan kerja | jam, gigi | ponsel |
| HP-064 | Rekam layar untuk membuat panduan | hp-foto, perisai | ponsel |
| HP-065 | Saring notifikasi yang mengganggu | hp-notif, silang | ponsel |
| HP-066 | Kurangi waktu layar | jam, hp | ponsel |
| HP-067 | Izinkan panggilan darurat saat mode hening | hp-notif, orang | ponsel |
| HP-068 | Siapkan HP anak dengan Family Link | orang, perisai | ponsel |
| HP-069 | Cegah pembelian tak sengaja dalam game | uang, kunci | ponsel |
| HP-070 | Batalkan langganan tersembunyi | uang, silang | ponsel |
| HP-071 | HP ramah orang tua | orang, hp | ponsel |
| HP-072 | Isi info medis darurat di layar kunci | hati, hp | ponsel |
| HP-073 | Aktifkan SOS darurat | seru, lokasi | ponsel |
| HP-074 | Siapkan peringatan gempa di HP | seru, hp-notif | ponsel |
| HP-075 | Bagikan lokasi langsung ke keluarga | lokasi, orang | ponsel |
| HP-076 | Teks otomatis untuk suara | speaker, hp | ponsel |
| HP-077 | Minta HP membacakan layar | speaker, hp | ponsel |
| HP-078 | Kaca pembesar dari kamera | kaca, hp-foto | ponsel |
| HP-079 | HP lemot | hp, gigi | ponsel |
| HP-080 | Masuk Safe Mode | perisai, hp | ponsel |
| HP-081 | Aplikasi sering menutup sendiri | hp, silang | ponsel |
| HP-082 | HP kena air | hp-air, seru | ponsel |
| HP-083 | Speaker pelan atau sember | speaker, kaca | ponsel |
| HP-084 | Lubang cas longgar atau kotor | charger, kaca | ponsel |
| HP-085 | Layar sentuh bergerak sendiri | hp-retak, cek | ponsel |
| HP-086 | Tombol power rusak | gigi, hp | ponsel |
| HP-087 | Perbarui sistem dengan aman | unduh, cek | ponsel |
| HP-088 | Cek spesifikasi dan garansi resmi | kaca, berkas | ponsel |
| HP-089 | Daftarkan atau cek IMEI | kaca, simcard | ponsel |
| HP-090 | Bersihkan HP dengan benar | hp-retak, kaca | ponsel |
| HP-091 | Siapkan HP sebelum dibawa servis | berkas, obeng | ponsel |
| HP-092 | Pesan tiket kereta resmi di HP | hp, lokasi | ponsel |
| HP-093 | Bayar QRIS dengan aman | qr, kunci | ponsel |
| HP-094 | Cek bukti transfer palsu | uang, kaca | ponsel |
| HP-095 | Gunakan peta offline | lokasi, unduh | ponsel |
| HP-096 | Atur kartu eSIM | simcard, hp | ponsel |
| HP-097 | Pakai dua nomor dengan dual SIM | simcard, hp | ponsel |
| HP-098 | Kirim foto tanpa turun kualitas | hp-foto, berkas | ponsel |
| HP-099 | Sambungkan HP ke TV | monitor, wifi | ponsel |
| HP-100 | Cari HP yang terselip di rumah | speaker, lokasi | ponsel |

## Laptop

| No | Topik | Ilustrasi | Peragaan |
|---|---|---|---|
| LAPTOP-001 | Matikan aplikasi startup | laptop, jam | tombol (Ctrl+Shift+Esc) |
| LAPTOP-002 | Baca Task Manager saat lemot | laptop, kaca | tombol (Ctrl+Shift+Esc) |
| LAPTOP-003 | Disk 100% terus | ssd, kaca | laptop |
| LAPTOP-004 | Cek laptop masih HDD atau SSD | ssd, cek | laptop |
| LAPTOP-005 | Cek slot dan kapasitas RAM sebelum membeli | ram, kaca | laptop |
| LAPTOP-006 | Kosongkan ruang dengan Storage Sense | ssd, sampah | laptop |
| LAPTOP-007 | Temukan file raksasa | berkas, kaca | laptop |
| LAPTOP-008 | Copot program bawaan yang tak perlu | sampah, laptop | laptop |
| LAPTOP-009 | Pilih mode daya yang tepat | baterai, gigi | laptop |
| LAPTOP-010 | Restart vs Shutdown vs Sleep vs Hibernate | laptop, jam | laptop |
| LAPTOP-011 | Laptop panas di kasur | laptop-panas, kipas | laptop |
| LAPTOP-012 | Bersihkan ventilasi tanpa membongkar | kipas, obeng | laptop |
| LAPTOP-013 | Kipas berisik terus | kipas, laptop-panas | laptop |
| LAPTOP-014 | Buat laporan kesehatan baterai | baterai, berkas | laptop |
| LAPTOP-015 | Batasi cas baterai laptop | baterai, gigi | laptop |
| LAPTOP-016 | Perpanjang baterai saat presentasi | baterai, slide | laptop |
| LAPTOP-017 | Baterai tidak mau mengisi | charger, baterai | laptop |
| LAPTOP-018 | Layar hitam tapi laptop menyala | monitor, charger | laptop |
| LAPTOP-019 | Blue screen | monitor, seru | laptop |
| LAPTOP-020 | Perbaiki file sistem dengan SFC dan DISM | monitor, cek | laptop |
| LAPTOP-021 | Tes RAM dengan Windows Memory Diagnostic | ram, kaca | laptop |
| LAPTOP-022 | Cek kesehatan disk | ssd, seru | laptop |
| LAPTOP-023 | Kembali dengan System Restore | jam, gigi | laptop |
| LAPTOP-024 | Masuk Safe Mode Windows | gigi, laptop | laptop |
| LAPTOP-025 | Batalkan pembaruan Windows bermasalah | unduh, silang | laptop |
| LAPTOP-026 | Buat flashdisk instalasi resmi Windows | flashdisk, unduh | laptop |
| LAPTOP-027 | Reset Windows tanpa salah pilih | gigi, seru | laptop |
| LAPTOP-028 | WiFi laptop tidak muncul | wifi, kaca | laptop |
| LAPTOP-029 | Tersambung WiFi tapi tanpa internet | wifi, silang | laptop |
| LAPTOP-030 | Tidak ada suara | speaker, laptop | laptop |
| LAPTOP-031 | Mikrofon dan kamera mati saat rapat | mikrofon, webcam | laptop |
| LAPTOP-032 | Touchpad tidak berfungsi | mouse, gigi | laptop |
| LAPTOP-033 | Keyboard mengetik huruf salah | keyboard, seru | laptop |
| LAPTOP-034 | Bluetooth gagal tersambung | bluetooth, laptop | laptop |
| LAPTOP-035 | Printer antre macet | printer, silang | laptop |
| LAPTOP-036 | Flashdisk tidak terbaca | flashdisk, seru | laptop |
| LAPTOP-037 | Jam dan tanggal selalu salah | jam, baterai | laptop |
| LAPTOP-038 | Perbarui driver dari sumber resmi | gigi, unduh | laptop |
| LAPTOP-039 | Ketumpahan air di laptop | laptop, seru | laptop |
| LAPTOP-040 | Atur cadangan File History | flashdisk, jam | laptop |
| LAPTOP-041 | Cadangan 3-2-1 | awan, flashdisk | laptop |
| LAPTOP-042 | Pulihkan versi lama dokumen | awan, jam | laptop |
| LAPTOP-043 | Enkripsi laptop | kunci, ssd | laptop |
| LAPTOP-044 | Jalankan pemindaian offline Defender | perisai, kaca | laptop |
| LAPTOP-045 | Lindungi folder dari ransomware | perisai, berkas | laptop |
| LAPTOP-046 | Bersihkan ekstensi browser mencurigakan | monitor, silang | laptop |
| LAPTOP-047 | Matikan notifikasi situs penipu | hp-notif, silang | laptop |
| LAPTOP-048 | Akun tamu atau anak terpisah | orang, perisai | laptop |
| LAPTOP-049 | Kunci otomatis saat menjauh | kunci, bluetooth | tombol (Win+L) |
| LAPTOP-050 | Lacak laptop hilang | lokasi, laptop | laptop |
| LAPTOP-051 | Kenali installer berbahaya | perisai, seru | laptop |
| LAPTOP-052 | Hapus data sebelum menjual laptop | sampah, ssd | laptop |
| LAPTOP-053 | Simpan kata sandi dengan pengelola sandi | kunci, perisai | laptop |
| LAPTOP-054 | 10 pintasan keyboard paling berguna | keyboard, bintang | tombol (Win+D) |
| LAPTOP-055 | Atur jendela dengan Snap Layout | monitor | tombol (Win+Z) |
| LAPTOP-056 | Desktop virtual | monitor | tombol (Win+Ctrl+D) |
| LAPTOP-057 | Riwayat clipboard Win+V | keyboard, berkas | tombol (Win+V) |
| LAPTOP-058 | Screenshot dan ambil teks dengan Snipping Tool | monitor, kaca | tombol (Win+Shift+S) |
| LAPTOP-059 | Rekam layar dengan Snipping Tool | monitor, mikrofon | laptop |
| LAPTOP-060 | Cari file cepat | kaca, berkas | tombol (Win+E) |
| LAPTOP-061 | Tampilkan ekstensi file | berkas, kaca | laptop |
| LAPTOP-062 | Ubah aplikasi bawaan | berkas, gigi | laptop |
| LAPTOP-063 | Sesi fokus dan Jangan Ganggu | jam, target | laptop |
| LAPTOP-064 | Tingkatkan produktivitas dengan PowerToys | gigi, target | laptop |
| LAPTOP-065 | Atur dua monitor | monitor, charger | laptop |
| LAPTOP-066 | Proyeksikan ke proyektor | proyektor, laptop | tombol (Win+P) |
| LAPTOP-067 | Kirim file tanpa kabel dengan Nearby Sharing | wifi, berkas | laptop |
| LAPTOP-068 | Hubungkan HP ke laptop dengan Phone Link | hp, laptop | laptop |
| LAPTOP-069 | Bantu dari jauh dengan Quick Assist | orang, perisai | laptop |
| LAPTOP-070 | Daftar isi otomatis di Word | berkas, buku | laptop |
| LAPTOP-071 | Nomor halaman beda untuk bab skripsi | berkas, buku | laptop |
| LAPTOP-072 | Mail Merge surat dan sertifikat | surat, tabel | laptop |
| LAPTOP-073 | Sitasi dan daftar pustaka di Word | buku, berkas | laptop |
| LAPTOP-074 | Track Changes dan komentar | berkas, orang | laptop |
| LAPTOP-075 | Rapikan tabel Word antarhalaman | tabel, berkas | laptop |
| LAPTOP-076 | Kunci baris judul Excel | tabel, kunci | laptop |
| LAPTOP-077 | Rumus IF untuk ketuntasan nilai | tabel, cek | laptop |
| LAPTOP-078 | XLOOKUP cari data siswa | tabel, kaca | laptop |
| LAPTOP-079 | COUNTIF dan SUMIF rekap absensi | tabel, orang | laptop |
| LAPTOP-080 | PivotTable pertama | tabel, target | laptop |
| LAPTOP-081 | Daftar pilihan dengan Data Validation | tabel, cek | laptop |
| LAPTOP-082 | Pisahkan nama dengan Flash Fill | tabel, bintang | laptop |
| LAPTOP-083 | Cetak Excel pas satu halaman | printer, tabel | laptop |
| LAPTOP-084 | Pulihkan dokumen Office belum tersimpan | berkas, unduh | laptop |
| LAPTOP-085 | Slide Master PowerPoint | slide, gigi | laptop |
| LAPTOP-086 | Presenter View | slide, monitor | laptop |
| LAPTOP-087 | Gabung dan pisah PDF tanpa situs berisiko | berkas, kunci | laptop |
| LAPTOP-088 | Kompres foto massal untuk unggah berkas | unduh, hp-foto | laptop |
| LAPTOP-089 | Cek spesifikasi laptop sendiri | kaca, laptop | laptop |
| LAPTOP-090 | Pilih laptop sesuai kebutuhan | laptop, target | laptop |
| LAPTOP-091 | Periksa laptop bekas | laptop, kaca | laptop |
| LAPTOP-092 | Uji dead pixel dan port laptop baru | monitor, kaca | laptop |
| LAPTOP-093 | Cek keaslian aktivasi Windows dan Office | cek, laptop | laptop |
| LAPTOP-094 | Rawat engsel dan layar | laptop, obeng | laptop |
| LAPTOP-095 | Posisi kerja ergonomis | orang, monitor | laptop |
| LAPTOP-096 | Rapat online suara dan wajah jelas | webcam, mikrofon | laptop |
| LAPTOP-097 | Bagikan layar tanpa membocorkan notifikasi | monitor, perisai | laptop |
| LAPTOP-098 | Ketik dengan suara di Windows | mikrofon, keyboard | tombol (Win+H) |
| LAPTOP-099 | Perbesar tampilan agar mata tidak lelah | kaca, monitor | laptop |
| LAPTOP-100 | Pindah data ke laptop baru | laptop, unduh | laptop |
