## v66.1 — Render video panjang tidak lagi melambat
- Pemilih sudut ruang 3D tidak lagi menghitung ulang berlipat ganda; letak lembar disimpan.
- Penggabungan potongan tetap jalan bila jalur folder berisi tanda petik.
- Perbaikan tipe pada gaya lama (`Halaman`).

## v66.0 — Hasil render PC dalam satu folder
- Semua video masuk `Videos/Hasil Studio Video/<judul>.mp4`, tanpa folder per video; thumbnail dan deskripsi di `Pendukung/`.

## v65.0 — Cukup audio
- Audio + beberapa kata ("youtube short, render pc") langsung dikerjakan, termasuk banyak video sekaligus.
- Judul kasus TLAC/Al-Hikam dikenali dari nama berkas.

## v63.0 — Audio ruang detektif
- Gerimis dan detak jam mengiringi ruang 3D (dibuat saat render; matikan dengan `"suasana": "hening"`).
- Suara narator lebih rata dan jelas; musik memberi ruang dan merunduk lebih halus.

## v62.0 — Kertas dan ilustrasi lebih hidup
- Kertas: remasan dan garis kusut, butiran, cahaya softbox, sudut terlipat.
- Ilustrasi: sapuan cat air, garis tinta seperti ditarik tangan, bayangan tipis. Ikut mati dengan `"atmosfer": false`.

## v61.0 — Suasana ruang detektif
- Gerimis di kaca jendela, berkas cahaya sore dengan debu halus, dua lampu dinding, pantulan lampu meja, uap kopi.
- Serat kayu lebih bervariasi dan gradasi warna hangat-sejuk. Matikan efek dengan `"atmosfer": false`.

## v60.0 — Cek versi sebelum mulai
- `scripts/cek_versi.py`: versi skill di akun dibandingkan dengan repo di awal setiap pekerjaan.
- Bila ketinggalan, pekerjaan berhenti dan tautan unduh skill terbaru diberikan.

## v59.0 — Hasil render PC terkumpul per judul
- Paket PC menyalin hasil ke `Videos/Hasil Studio Video/<judul>/`.
- `gabung_pc.py`: beberapa video dalam satu zip dengan `RENDER-SEMUA.bat`.

## v58.0 — Panduan YouTube
- `references/youtube.md`: ide outlier, pasangan judul-thumbnail, pembukaan 15 detik, Shorts, bab, gerbang unggah, baca retensi.

## v57.0 — Render di PC dengan GPU
- `paket.py --pc`: zip siap klik (RENDER.bat, render.sh) berisi aset brand.
- GPU untuk menggambar dan encode akhir di Windows/macOS, kembali ke CPU bila gagal; repo tetap memakai CPU.
- Windows: klik di jendela tidak lagi membekukan render, PC tidak tidur, jumlah tab mengikuti core dan RAM.
- Kemajuan per potongan dengan perkiraan sisa waktu; thumbnail dipakai ulang bila proyek tidak berubah.

## v56.0 — Cahaya ruangan dipanggang, render lebih ringan
- Ruang 3D memakai meshBasicMaterial dengan cahaya tetap (`cahaya.ts`); 3 lampu dan material PBR dibuang.
- Kamera, teks, dan ilustrasi tidak berubah.

## v55.0 — Tipografi baru dan aset berkas kasus
- Huruf: Fraunces (judul), Libre Franklin (isi), Noto Naskh Arabic (Arab, dibesarkan), baris judul seimbang.
- Kertas lebih tajam dan berserat, berpenjepit, bekas cangkir; lembar lama memuat catatan asli adegannya.
- Papan memakai foto bukti (peta, sidik jari, surat); meja berisi kaca pembesar, pipa, dan amplop.

## v54.0 — Teks menempel di kertas meja dan papan kasus
- Dua lembar di meja dan tiga di papan kasus; teks mengikuti perspektif kertas, tidak melayang.
- Kertas berserat, bertepi alami, berlipat, berbayang; lembar yang sudah dibahas dicap DIPERIKSA.
- Kamera menyelam ke tiap lembar dan mundur sebentar saat pindah; kartu bukti melayang dibuang.

## v53.0 — Lembar kertas menggantikan sorotan putih
- Isi adegan di atas lembar kertas berpaku dengan tepi tegas.
## v52.0 — Aset Google Flow terpasang
- Tekstur kayu, wallpaper, gabus, kulit, dan pemandangan London asli di ruang 3D.
- 21 stiker benda baru; proporsinya mengikuti gambar asli.
- Wallpaper dinding samping berulang rapi; tepi panorama tidak lagi terlihat.

## v51.0 — Satu ruang detektif 3D, satu kamera
- Ruangan Three.js: meja, papan kasus, jendela London, rak, kursi; kamera berjalan tanpa potongan.
- Tekstur dan panorama Google Flow opsional lewat `tambahan/`; benda `p-*` tetap didukung.
- Butuh `three`, `@react-three/fiber`, `@remotion/three`.

## v49.0 — Gerak tokoh, sambungan objek, animasi teks, donat, bunyi transisi, rapor mutu
- Tokoh bernapas, condong ke isi, dan mengangguk (`gerak.tsx`).
- Benda yang sama di dua adegan berurutan terbawa ke adegan berikutnya.
- `animasi`: `ketik`, `tirai`. Grafik `bentuk: "donat"`.
- Bunyi mengikuti transisi; `suasana: "otomatis"`. Rapor `scripts/nilai.py`.
- Latar baru tanpa blur agar render lebih cepat. Uji L5, N1.

## v48.0 — Lingkungan dinamis, transisi bercerita, bingkai teks
- 4 lingkungan baru selain kantor: `bukti`, `digital`, `nyata`, `malam` (`template/src/lingkungan.tsx`), dipilih otomatis dari jenis adegan.
- 5 transisi baru: `dorong`, `tarik`, `geser`, `fokus`, `cahaya`; dipilih dari hubungan antar adegan (`pilihVisual.ts`).
- Bingkai teks `panel`: `arsip`, `koran`, `rahasia`, `plakat` (`panel.tsx`).
- Tanpa bingkai video: jendela kantor tidak lagi mengurung layar; garis keliling thumbnail gaya papan dibuang.
- Subtitle gaya papan: cokelat tua bergaris emas. Validasi `cek.py`, uji L1-L4.

## v47.0 — Latar ruang detektif
- Bingkai kertas sobek, selotip, paku lembar, dan sobekan koran/peta dibuang; isi adegan langsung di atas latar.
- Latar baru: jendela London berkabut, meja kayu, sidik jari, jejak kaki, kaca pembesar (`template/src/papan.tsx`).

## v46.0 — Aset tutorial HP dan laptop
- 35 ilustrasi baru (baterai HP, SIM, microSD, SSD, RAM, kipas, printer, dll.) di `src/perangkat.tsx`.
- Peragaan baru `laptop` (kursor mengklik menu) dan `tombol` (pintasan keyboard).
- `references/tutorial-perangkat.md`: aset untuk 200 topik tutorial. `cek.py` memberi SARAN bila nama ilustrasi tidak dikenal. Uji T1-T3.

## v45.0 — Usulan visual dari narasi
- `waktu.py` menandai tiap kalimat dengan usulan jenis adegan (`-> jam`, `-> dokumen`, dst.) lewat `scripts/pilih.py`.
- Usulan saja: `proyek.json` tidak diubah otomatis; jenis detektif tidak diusulkan berulang pada video pendek. Uji V1-V2.

## v44.0 — Transisi selam
- Sesudah `jam`, `peta`, atau `dokumen`, lensa terbuka dari titik bukti dan lembar lama terdorong ke sana.
- Atur lewat `"transisi"` ("selam"/"biasa") dan `"fokus"` [x, y]; validasi di `cek.py`, uji K6-K7.

## v43.0 — Analisis dokumen dan cahaya satu arah
- Adegan `dokumen`: kaca pembesar mendatangi baris janggal, stabilo menyapu, catatan detektif muncul.
- Cahaya gaya papan konsisten dari kiri atas (latar dan gradasi kertas lembar bukti).
- Contoh `contoh/bukti3d.json` diperluas; validasi di `cek.py` dan uji K4-K5.

## v42.0 — Kamera bercerita dan bukti 3D
- Kamera gaya papan mengikuti jenis adegan (dorong, tarik, geser, turun, orbit, fokus); bisa ditimpa `"kamera"` per adegan.
- Adegan `jam`: jam analog 3D, waktu kesaksian lawan bukti, baji selisih dan cap selisih.
- Adegan `peta`: denah miring berperspektif, rute bergerak, pin bertanda.
- Contoh `contoh/bukti3d.json`; validasi di `cek.py` dan uji K1-K3.

## v41.1 — Lebih hidup
- Baki bukti di 9:16 (adegan tanpa tokoh, 2-4 petunjuk): bukti terkumpul dan yang masih "MISTERI".
- Kaca pembesar menyapu judul pembuka (`"lensa": false` mematikan); tokoh masuk seperti stiker ditempel.
- Lapisan depan di luar fokus dan cahaya lampu meja.
- Suara otomatis: kertas tiap pindah halaman, stempel saat cap (saat `efek` aktif).
- Bayangan disederhanakan agar render cepat.

## v41.0 — Papan bukti 3D
- Gaya bawaan baru: kertas kraft, sobekan koran dan peta, pita, paku, benang merah (`template/src/papan.tsx`, `references/papan.md`).
- Isi adegan di lembar bukti sobek yang jatuh dalam 3D; label `BUKTI A/B/C`, cap `TERPECAHKAN`; bidang baru `label`, `cap`.
- Tokoh dan benda sampul menjadi potongan stiker; sampul berjudul besar di kertas sobek.
- Transisi sapuan sobek dan balik halaman; debu, kedip, dan freeze dihilangkan agar nyaman ditonton.
- Gaya lama: `"gaya": "pena"`. Proyek lama yang diperbarui mesinnya otomatis memakai gaya papan.

## v40.4 — Suara tidak pecah
- Pembatas puncak setelah penyamaan volume di `scripts/render.py`; volume tetap -14 LUFS.
- Proyek lama: `siapkan.py <folder> --perbarui-mesin`, lalu paket ulang.

## v40.3 — Ornamen bergerak dan saran mutu per mode
- Ornamen tiap mode bergerak halus; sampul (frame pertama) tetap utuh.
- `scripts/mode.py` mengisi pose dan label sampul bawaan (pilihan yang sudah ditulis tidak ditimpa) dan memberi SARAN khas mode.
- Repo: revisi yang diunggah saat render berjalan tidak lagi ikut terhapus; paket gagal ditandai `.gagal` dan tidak diulang sampai ada perubahan (`runner/antrean.py`, `render.yml`).
- Satu zip `paket-repo*.zip` di `tambahan/` memasang semua berkas runner/ dan sumber/ ke tempatnya.

## v40.2 — Lima mode bergaya
- Mode investigasi, tutorial, edukasi, hikmah, promosi: ornamen tepi, warna aksen, dan musik berbeda (`scripts/mode.py`, `references/mode.md`, `template/src/gayaMode.tsx`).
- `sumber/tambalan.json` untuk mengubah sebagian berkas besar.

## v40.1 — Pengembangan lewat repo
- Rilis `skill-terbaru` hanya terbit bila `uji.py` lulus.
- CHANGELOG, versi package, dan paket pemasangan repo diselaraskan otomatis saat dibangun.
- `references/repo.md` menjelaskan cara mengembangkan dan memasang skill.

## v40.0 — Mode promosi "Kasus Kebutuhan"
- Panduan baru `references/promosi.md`: investigasi kebutuhan, edukasi cara memilih, uji barang jujur, aturan TikTok Shop / Shopee Video / Facebook Pro.
- Adegan baru: `gejala`, `kriteria`, `produk`, `cocok`, `jujur`, `ajakan` (`template/src/promosi.tsx`).
- `"mode": "promosi"`: foto barang tidak dijadikan gambar pena, tanpa debu/cahaya di atas layar.
- Pemeriksaan (`scripts/promo.py`): barang asli wajib ada, keterangan affiliate, izin edar, klaim berlebihan, ajakan keluar aplikasi.
- Contoh `contoh/promosi.json`. `runner/` dan workflow repo tidak berubah: cukup unggah `.skill`.

## v39.2 — Hemat kuota
- Panduan wajib diringkas ke `references/daftar-periksa.md`; referensi rinci dibuka hanya bila pemicunya ada.
- Memperbaiki keterangan ducking musik yang tidak sesuai dengan `render.py`.

## v39.1 — Perbaikan bug
- Runner memilih paket terbaru bila `.zip` dan `.zip.00N` sama-sama ada; bagian basi diabaikan (perbarui `runner/` di repo).
- `paket.py` membuang hasil lama bernama sama dan membuat folder keluaran.
- `siapkan.py` memulihkan foto tokoh yang hilang dan memperbaruinya pada `--perbarui-mesin`.
- `cek.py --statis` tidak crash bila adegan tanpa `jenis`.
- Versi `package.json` diselaraskan.

## v39.0 — Intelligent Typography & Motion Graphics Engine
- Menambahkan `references/typography-motion-graphics.md` untuk hierarki tipografi, keterbacaan, kinetic typography, infografis, timing, adaptasi rasio, dan QC.
- Mengintegrasikan panduan ke `SKILL.md` tanpa mengubah font brand atau standar ukuran yang sudah berlaku.
- Menegaskan bahwa data, satuan, sumber, serta timing harus akurat; custom motion yang belum didukung wajib dipratinjau.
- Tidak mengubah schema `proyek.json`, template/komponen Remotion, aset, skrip, runner, cache, pipeline GitHub Actions, atau workflow.

## v38.0 — Intelligent Color Grading & Visual Finishing Engine
- Menambahkan `references/color-grading-visual-finishing.md` untuk pengarahan warna, kontinuitas tonal, warna-akurat, finishing, dan QC.
- Mengintegrasikan panduan ke `SKILL.md`; memakai `PRODUKSI.md` yang sudah ada.
- Tidak mengubah schema, template/komponen Remotion, aset, skrip, runner, cache, pipeline, atau workflow.

