# Lingkungan, transisi, bingkai teks (v48, gaya papan)
Semua otomatis; tulis bidang hanya bila pilihan otomatis kurang pas.

| Bidang | Nilai | Otomatis |
|---|---|---|
| `latar` (adegan atau proyek) | `kantor`, `bukti`, `digital`, `nyata`, `malam` | grafik/angka/ponsel/laptop: digital; peta/dokumen/papan/berkas: bukti; produk/gejala/ajakan: nyata; pembuka: malam; mode tutorial: digital; lainnya kantor |
| `transisi` | `selam`, `sapu`, `balik`, `dorong`, `tarik`, `geser`, `fokus`, `cahaya`, `biasa` | setelah bukti: selam; penutup: tarik; kutipan: fokus; ber-`cap`: cahaya; data: dorong; banding/langkah: geser |
| `panel` (judul, teks, kutipan, penutup) | `arsip`, `koran`, `rahasia`, `plakat` | tanpa panel |

## Aturan sutradara
- Tidak ada bingkai video. Bingkai hanya untuk teks (`panel`, label, slip kepala, subtitle).
- Satu adegan satu pesan dan satu fokus. Visual menjelaskan, bukan menghias.
- `latar` mengikuti topik; jangan memaksakan kantor. Latar `malam` untuk hook atau suasana, bukan penjelasan panjang.
- `panel` paling banyak 2-3 per video, pada kalimat inti.

## Gerak, teks, grafik, suara, rapor (v49)
- Tokoh otomatis bernapas, condong ke arah isi, dan mengangguk; `"gerak": false` mematikan.
- Sambungan objek: beri `ilustrasi`/`benda` yang sama pada dua adegan berurutan; bendanya terbawa ke adegan berikutnya.
- `"animasi": "ketik"` atau `"tirai"` (judul, teks, kutipan, penutup). Pakai pada 1-2 adegan saja.
- Grafik donat: `"jenis": "grafik", "bentuk": "donat"` dengan `data` 2-5.
- Bunyi transisi otomatis bila `efek` aktif. `"suasana": "otomatis"`: hujan untuk latar malam, perapian untuk kantor.
- `python scripts/nilai.py .` memberi rapor hal yang terukur; keindahan gambar tetap dinilai dari hasil render.
