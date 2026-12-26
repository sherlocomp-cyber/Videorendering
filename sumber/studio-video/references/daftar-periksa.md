# Daftar periksa produksi (baca sekali, sebelum storyboard)
Ringkasan semua panduan pengarahan. Cukup berkas ini + `storyboard.md`. Referensi rinci dibuka **hanya** bila pemicunya
di `SKILL.md` (bagian "Referensi rinci") muncul. Semua keputusan dicatat ringkas di `PRODUKSI.md`.

## Urutan prioritas bila bentrok
Instruksi pengguna > kebenaran, keselamatan, privasi, hak cipta > platform, rasio, durasi, keterbacaan > genre dan emosi
cerita > kemampuan aset/mesin yang nyata > identitas SHERLOCOMP > hiasan.

## 1. Brief
- Janji penonton, satu pertanyaan penggerak, payoff yang benar-benar ada di materi, alasan relevan sekarang.
- Satu profil utama (maks. satu aksen): dokumenter, edukasi, investigasi, tutorial (UI jadi fokus), promosi (produk jadi
  fokus), narasi, atau berita (beri label ketidakpastian).

## 2. Cerita
- Hook > konteks minimum > petunjuk bertahap > satu pembalikan bila wajar > payoff > satu ajakan.
- Maks. satu pertanyaan utama + satu sekunder terbuka; semuanya ditutup. Tiap segmen menambah sesuatu.
- Narasi dari pengguna tidak diubah tanpa izin. Jangan menjanjikan performa platform.

## 3. Shot dan komposisi
- Satu shot satu fokus dan satu fungsi (orientasi, bukti, demonstrasi, reaksi, perbandingan, payoff, jeda).
- Ukuran shot mengikuti fungsi (wide = konteks, medium = aksi, close-up = bukti/reaksi); divariasikan.
- Desain asli sesuai rasio; teks tidak menutupi wajah, tangan, bukti, atau area tombol platform.
- Latar: 2-5 ciri tetap, satu arah cahaya, lebih sederhana daripada subjek. Tetap terang.

## 4. Gerak dan potongan
- Gerak harus menjelaskan, mengungkap, atau mengarahkan mata. Satu gerak utama per shot.
- Template sudah memberi zoom, spring, jatuhnya lembar, sapuan sobek/balik halaman: jangan ditumpuk tanpa alasan.
- Adegan penting: setup > aksi > payoff > tahan. Hard cut bawaan; transisi hanya bila bermakna.
- Jaga arah pandang, arah gerak, posisi, dan properti antaradegan. Jangan mengklaim J-cut/L-cut.

## 5. Tokoh
- Satu tokoh per video, hadir hanya dengan peran jelas (pemandu, memeriksa, menunjuk, bereaksi); maks. 60% adegan.
- Pose/ekspresi hanya yang ada di `tokoh-foto.md`. Tidak ada lip-sync suara. Wajah dan busana brand tidak diubah.

## 6. Aset dan kejujuran visual
- Urutan pilih: asset pengguna > foto/dokumen sumber > aset template > ilustrasi > diagram > metafora > teks ringkas.
- Bedakan dokumentasi, ilustrasi, rekonstruksi (beri label), dan metafora. Jangan mengarang bukti, angka, atau UI.
- Data: nilai, satuan, sumber benar; skala grafik tidak menyesatkan.

## 7. Teks dan warna
- Ukuran dan font mengikuti standar 6 di `SKILL.md`. Satu layar satu hal untuk dibaca; waktu baca 3 kata/detik + 1.
- Makna tidak hanya lewat warna. Hijau = benar, merah = peringatan. Warna produk, UI, dokumen, logo tidak diubah.

## 8. Audio
- Prioritas: narasi > emosi adegan > SFX yang punya alasan > identitas musik. Hening boleh.
- Satu musik per babak; ganti saat emosi berubah. Narasi sudah bermusik: `"musik": null`.
- Musik otomatis merunduk saat narator bicara (`render.py`). Jangan mengaku sudah mendengar hasilnya.

## 9. Sebelum paket
- Teks adegan ditutup: apakah gambar masih menjelaskan? Bila tidak, ganti.
- Jeda cukup setelah info penting; tidak ada efek ramai tanpa fungsi.
- Tulis 3 kelemahan, perbaiki yang terbesar. `custom.tsx` baru = belum teruji, kirim pratinjau dulu.
- Tanpa hasil render, QC visual dan audio **belum final**.
- Jangan menambah schema, properti, jenis adegan, API, aset, atau file wajib di luar yang didukung template.
