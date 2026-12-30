# Gaya papan bukti 3D (bawaan)
Kolase investigasi: semua digambar kode di `src/papan.tsx`, tanpa gambar berhak cipta.

## Otomatis di tiap adegan
- Latar: kertas kraft, sobekan peta/koran di sudut, siluet London, pita penanda (warnanya mengikuti `mode`),
  dua benang merah berpaku yang hanya lewat di belakang lembar.
- Isi adegan ada di **lembar bukti** (kertas sobek krem, alas merah, selotip, paku) yang jatuh ke papan.
  Petunjuk memberi label `BUKTI A, B, C`; pembuka `KASUS BARU`; penutup mendapat cap `TERPECAHKAN`.
- Kepala layar: label `PETUNJUK n/N` dan `kaligrafi` sebagai slip kertas berpaku.
- Tokoh, dan sampul beserta bendanya: potongan stiker (tepi krem, lapis merah, bayangan).
- Pindah adegan bergantian: sapuan tepi sobek dan balik halaman (15 frame). Kamera mendorong sangat pelan.
- Tanpa debu, kedip, getar berulang, atau freeze gambar pena: nyaman ditonton. `beku` diabaikan.

- 9:16, adegan berpetunjuk tanpa tokoh dan tanpa caption (2-4 petunjuk): baki bukti di bawah. Nama di baki =
  `label` atau `teks` (maks. 24 huruf), jadi tulis teks petunjuk yang pendek.
- Pembuka: kaca pembesar menyapu judul sekali (`"lensa": false` mematikan). Beri pembuka minimal 3 detik.
- Bila `efek` aktif: suara kertas tiap pindah adegan dan stempel saat cap, kecuali adegan sudah punya `sfx`
  (stempel tetap berbunyi).

## Yang bisa diatur per adegan
- `label`: ganti teks label bukti (maks. 14 huruf), mis. `"SAKSI 1"`, `"BARANG BUKTI"`.
- `cap`: cap merah yang dihantamkan, mis. `"PELAKU"`, `"MITOS"`, `"FAKTA"` (maks. 12 huruf). Paling banyak 2 per video
  selain penutup, di momen terungkap, dengan sfx `stempel`.

## Menyutradarai
- Cap dan label adalah aksen cerita, bukan tempat informasi penting.
- Lembar memberi tepi: teks tiap adegan sedikit lebih pendek daripada gaya lama. Tangani `TERLALU PADAT`.
- `custom.tsx` digambar di dalam lembar: latarnya terang, ukur dengan `useRuang()`, jangan memakai posisi layar.

## Satu ruang detektif 3D + lembar kasus nyata (v54, bawaan)
- `src/ruang.tsx` (ruangan), `src/meja.ts` (kamera dan posisi lembar), `src/tempel.tsx` (teks menempel ke kertas),
  `src/lembarKertas.ts` (tekstur kertas).
- Dua lembar di meja, tiga lembar di papan kasus. Teks adegan menempel pada lembar (ikut perspektif kamera),
  tidak pernah melayang. Lembar yang sudah dibahas menyimpan judulnya dan cap `DIPERIKSA`.
- Adegan pertama menyelam dari ruangan ke meja. Adegan bukti ke papan, lainnya ke meja, penutup kembali ke meja
  (laporan akhir). `"stasiun": "papan" | "meja" | "jendela" | "wide"` menimpa.
- Kamera butuh sekitar 1 detik untuk berpindah: beri tiap adegan minimal 2,5 detik. `transisi` diabaikan.
- Adegan `gambar`, serta adegan dengan `latar` atau `"ruang": false`, tidak memakai lembar 3D.
- `custom.tsx` digambar di atas lembar: ukur dengan `useRuang()`, jangan memakai posisi layar.
- Aset tekstur opsional: `references/aset-ruang.md`.
- Suasana (`src/efek.tsx`): gerimis di kaca, berkas cahaya dan debu, lampu dinding, pantulan lampu meja, uap kopi,
  gradasi warna. Matikan dengan `"atmosfer": false` di proyek.json.

