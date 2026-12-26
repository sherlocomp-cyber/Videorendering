# Mode promosi "Kasus Kebutuhan" (TikTok, Shopee Video, Facebook Pro)

Penonton tidak datang untuk melihat iklan. Mereka bertahan bila videonya tentang **masalah mereka**, dan percaya bila
mereka pulang membawa sesuatu walau tidak membeli. Jadi urutannya: selidiki kebutuhan, ajarkan cara memilih, baru
periksa barangnya secara terbuka. Barang adalah "tersangka solusi" yang diuji, bukan bintang yang dipuji.

Uji sebelum dikirim: **bila adegan barang dibuang, apakah videonya masih berguna?** Bila tidak, edukasinya masih tipis.

## 1. Bahan (tanya sekali saja, lewati yang sudah ada)
1. **Foto/video asli barang** dari pengguna. Video pemakaian nyata (tangan, ukuran dibanding benda lain, sebelum-sesudah
   pada kondisi yang sama) jauh lebih kuat daripada foto. Tanpa bahan ini jangan buat video berkeranjang: tawarkan video
   edukasi murni (tanpa menyebut barang), dan minta pengguna memotret. Jangan menggambar tiruan barang, jangan membuat
   foto AI, jangan memakai video orang lain.
2. **Fakta dari label / halaman produk** (tangkapan layar boleh): ukuran, bahan, isi, garansi, nomor izin. Halaman
   marketplace sering tidak bisa dibuka dari sini, jadi jangan menebak dari nama barang.
3. Platform, dan hubungan: affiliate, toko sendiri, atau endorse.
4. Pengalaman jujur pengguna: sudah dicoba atau belum, kekurangannya apa. Belum dicoba = jangan ada kalimat
   "saya pakai", "terbukti di saya", atau testimoni apa pun. Tokoh detektif hanya memeriksa, tidak bersaksi.

## 2. Investigasi kebutuhan (isi di PRODUKSI.md sebelum storyboard)
| pertanyaan | isi |
|---|---|
| Siapa "korbannya" (satu orang, satu situasi) | mis. ibu yang menemani anak belajar malam |
| Gejala yang ia lihat/rasakan sendiri | 2-4, konkret, bisa dibayangkan |
| Kemungkinan penyebab | lebih dari satu; sebut yang **tidak** diselesaikan barang ini |
| Kriteria solusi yang baik | 2-3, berlaku juga untuk barang merek lain |
| Bukti barang memenuhi tiap kriteria | terlihat di foto/video, tertulis di label, atau "cek" |
| Batasan barang | minimal satu, jujur |

Sumber gejala: pengalaman pengguna, komentar/ulasan pembeli yang ia tempelkan, atau pencarian web. Jangan mengarang
angka, survei, atau "banyak orang". Bila barang tidak memenuhi kriteria terpentingnya, katakan ke pengguna sebelum
membuat video; sarankan barang atau penonton sasaran lain.

## 3. Struktur 30-45 detik
| # | jenis | detik | tugas |
|---|---|---|---|
| 1 | `pembuka` | 3 | masalah atau pertanyaan, **bukan** nama barang |
| 2 | `gejala` | 5-7 | penonton merasa "itu saya" (kebutuhan) |
| 3 | `kriteria` | 6-8 | ilmunya: cara memilih, beserta sebabnya (edukasi) |
| 4 | `produk` | 6-8 | barang asli, maks. 3 ciri yang terlihat |
| 5 | `cocok` | 6-7 | barang diuji terhadap kriteria; `tidak`/`cek` boleh dan menambah percaya |
| 6 | `jujur` | 5-6 | cocok untuk siapa, kurang cocok untuk siapa |
| 7 | `ajakan` | 4-5 | satu tindakan |

Contoh lengkap: `contoh/promosi.json`. Ajakan yang baik meminta penonton **mengecek kebutuhannya dulu**
("Ukur mejamu; kalau pas, cek keranjang"). Video 15-20 detik: pembuka > produk (demo) > jujur > ajakan.

## 4. Sudut cerita (pilih 3 yang paling cocok untuk brainstorming, tandai satu)
| sudut | hook bentuknya | adegan andalan |
|---|---|---|
| Diagnosis kebutuhan | "Kenapa meja belajar bikin cepat lelah?" | gejala, kriteria |
| Salah pilih | "Jangan beli lampu belajar sebelum cek ini" | kriteria, banding |
| Tebak dulu | "Mana yang bikin bayangan?" | tebak, produk |
| Mitos vs fakta | "Makin terang belum tentu nyaman" (hanya bila ada dasarnya) | banding, produk |
| Uji langsung | "Kita tes di meja 40 cm" (butuh video uji asli) | produk (video), cocok |
| Untuk siapa | "Barang ini bukan untuk semua orang" | jujur, cocok |

Untuk menguji mana yang laku, tawarkan 2 hook cadangan; satu variabel per unggahan, bandingkan tonton 3 detik dan klik
keranjang di analitik aplikasi. Jangan mengunggah video yang hampir sama berulang-ulang.

## 5. Bidang proyek.json
    "mode": "promosi",
    "promosi": {"barang": "...", "kategori": "elektronik", "hubungan": "affiliate", "izinEdar": "..."},
    "watermark": "", "intro": null, "sampul": 0.4
`hubungan`: `affiliate` | `toko-sendiri` | `endorse` (tampil otomatis di adegan ajakan).

| jenis | bidang |
|---|---|
| gejala | teks, butir[] 2-4, sub? |
| kriteria | teks, poin[] 2-3 {teks (maks. 30 huruf), sebab?} |
| produk | file (foto/video asli), teks?, butir[] maks. 3, sub?, pas?: "penuh" |
| cocok | teks, poin[] 2-4 {teks, hasil: "ya"/"tidak"/"cek"}, file? |
| jujur | teks, cocok[] 1-3, tidak[] 1-3 |
| ajakan | teks, tombol, sub?, file? |

`banding`, `tebak`, `timbangan`, `gambar`, dan adegan lain tetap boleh dipakai. Di mode ini foto barang tidak dijadikan
gambar pena dan tidak ada debu/cahaya di atas layar. Latar kertas, tokoh (maks. pembuka + satu reaksi), dan gaya
detektif tetap. Thumbnail memakai `gambar` = foto barang dan judulnya tentang masalah.

Video barang diputar tanpa suara aslinya. Suara: rekam di aplikasi (mode tanpa audio, `naskah.py`; isi `vo` tiap
adegan) atau pakai narasi pengguna dengan caption aktif.

## 6. Kejujuran klaim (berlaku untuk layar, vo, caption, dan komentar)
- Tidak ada: "paling", "nomor 1", "termurah", "dijamin", "pasti", "100%", hasil instan, stok atau waktu palsu,
  testimoni karangan, menjelekkan merek lain, ketakutan yang dibesar-besarkan. `cek.py` menandainya.
- Tiap klaim barang punya sumber di tabel verifikasi PRODUKSI.md (label, halaman produk, atau terlihat di video).
- Obat: tolak. Kosmetik, suplemen, pangan: wajib `izinEdar` dari label; tanpa klaim menyembuhkan, mengubah tubuh,
  melangsingkan, memutihkan cepat, atau foto before-after tubuh. Barang untuk bayi/anak: jangan klaim kesehatan atau
  keamanan yang tidak tertulis di label, dan bicara kepada orang tua, bukan kepada anak.
- Produk terlarang atau tiruan merek: jangan dibuatkan.

## 7. Aturan platform (dicek 26 Des 2026; berubah cepat, cari lagi bila pengguna kena pelanggaran)
| platform | yang perlu dijaga | tombol ajakan |
|---|---|---|
| TikTok Shop | barang tampil jelas dan diperagakan; gambar diam/slide saja berisiko dinilai kualitas rendah; harga dan klaim akurat; tanpa watermark, link, atau ajakan keluar aplikasi; aktifkan label konten komersial | "Cek keranjang kuning" |
| Shopee Video | konten orisinal tanpa watermark platform lain; konten yang dibuat/diubah signifikan oleh AI wajib diberi LabelAI; dilarang demo palsu | "Cek produk di video ini" |
| Facebook Pro | Reels orisinal dengan nilai tambah; unggah ulang atau edit tipis diturunkan jangkauannya; pakai label kemitraan bila berbayar | "Link ada di komentar" atau fitur produk di akunnya |

Animasi grafis skill ini bukan demo barang: demonya harus dari foto/video asli. Bila satu video dipakai lintas platform,
buat ulang paketnya dengan `tombol` masing-masing (nama berbeda), jangan unduh dari satu aplikasi lalu unggah ke lainnya.

## 8. Teks unggahan (tambahan untuk deskripsi.md)
- Baris 1: masalah penonton, bukan nama barang. Lalu 1-2 baris ilmu singkat, ciri barang, keterangan hubungan
  (mis. "Link affiliate, saya bisa dapat komisi"), satu ajakan, 3-5 tagar kata kunci kebutuhan.
- Komentar tersemat: ringkasan kriteria (berguna disimpan).
- 3 balasan siap pakai untuk keberatan umum ("mahal", "awet?", "cocok untuk ... ?"), jujur, tanpa mendesak.
- Shopee Video: deskripsi pendek, produk ditandai lewat fitur aplikasi.
