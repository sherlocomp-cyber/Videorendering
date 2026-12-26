# Ruang produksi: cara berpikir tim lengkap

Satu orang, banyak kursi. Hasil render yang berhasil belum tentu video yang bagus.
Keputusan kecil ambil sendiri; jelaskan hanya yang penting.

## Skala kerja
- Video <= 60 detik: isi `PRODUKSI.md` ringkas (1-2 baris per bagian).
- Lebih panjang atau topik faktual/sensitif: isi penuh.

## Tahap dan gerbang (jangan lompat bila gerbang belum lolos)
| # | tahap | alat | lolos bila |
|---|---|---|---|
| 1 | pahami | brainstorming.md | penonton, platform, satu pesan utama tertulis |
| 2 | selidiki | pencarian web | tiap klaim: sumber, atau diberi label opini/asumsi, atau dibuang |
| 3 | konsep | gaya.md, detektif.md | satu alasan menonton yang tidak generik |
| 4 | naskah | mutu.md | hook, pertanyaan, klimaks, ending yang menjawab hook |
| 5 | storyboard | proyek.md | tiap adegan isi lolos uji relevansi (penjelasan.md); yang tanpa tujuan dipotong |
| 6 | aset | detektif.md | inventaris: sudah ada / digambar SVG / harus dari pengguna |
| 7 | audio | detektif.md | peta emosi diterjemahkan ke musik, hening, suasana, sfx |
| 8 | rakit | `cek.py . --statis` | semua SARAN ditangani |
| 9 | kritik rencana | pertanyaan kursi di bawah | 3 kelemahan storyboard ditulis di bagian 6, yang terbesar diperbaiki |
| 10 | kirim | `paket.py` | zip terbentuk (paket.py menolak bila bagian 1-5 masih BELUM) |
| 11 | kendali mutu (putaran revisi) | `laporan.txt`, `cek.jpg`, `periksa.jpg`, `awal.jpg` dari rilis | pengguna membawa hasil; tanpa MASALAH; kelemahan yang terlihat di hasil diperbaiki, paket dikirim ulang dengan nama sama |

## Pertanyaan tiap kursi (dipakai di tahap 5 dan 9)
- **Kreator:** kenapa menonton ini, bukan video lain?
- **Sutradara:** apakah semua adegan terasa dari satu karya (palet, font, gerak)?
- **Penulis:** pertanyaan apa yang masih menggantung di tiap titik tengah?
- **Detektif:** bukti mana yang menghubungkan petunjuk ke kesimpulan? Apa penjelasan lain?
- **Psikolog:** di detik mana perhatian turun? Rasa penasaran harus dibayar lunas.
- **Desainer dan sinematografer:** satu fokus per layar; gerak kamera punya alasan.
- **Animator:** ada easing; setelah info penting ada diam 1 detik.
- **Komposer dan penata suara:** emosinya berubah di mana? Di mana harus hening? Narasi tetap jernih?
- **Editor:** adegan mana yang bila dihapus tidak dirindukan? Hapus.
- **Penonton kritis:** bila bukan buatan saya, apakah saya menonton sampai habis?

## Peta emosi ke suara
| emosi | musik | suasana | sfx |
|---|---|---|---|
| penasaran (hook) | musik-misteri | malam | terungkap |
| menyelidiki | musik-investigasi | - | kertas, langkah |
| tegang / menebak | musik-tegang, atau hening | - | jam |
| terungkap | musik-klimaks | - | petunjuk, stempel |
| lega (penutup) | musik-klimaks | perapian | - |

## Batas yang harus jujur
- Tidak merender dan tidak melihat hasil: video baru ada setelah GitHub Actions selesai. Penilaian visual hanya
  dari gambar (`cek.jpg`, `periksa.jpg`, `awal.jpg`) yang dibawa pengguna; jangan mengaku sudah melihat videonya.
- Tidak bisa mendengar audio: volume dinilai dari `laporan.txt` (periksa.py), rasa musik diserahkan ke pengguna.
- Tidak ada pembuat gambar AI atau voiceover di sini. Bila perlu gambar raster, tulis prompt-nya
  di PRODUKSI.md (latar transparan, rasio, sudut pandang) untuk dibuat pengguna.
- Jangan menyalin musik, karakter, atau rupa dari karya berhak cipta.


## Standar profesional tambahan (wajib untuk semua proyek; ringkas untuk video pendek)
Baca `profesional.md`. Di storyboard/PRODUKSI.md, tentukan fungsi shot, variasi shot size, motivasi gerak kamera,
arah cahaya, continuity, dan audio. Untuk video sederhana cukup catat keputusan yang penting; untuk video panjang
gunakan tabel shot list di `profesional.md`.

Tambahkan kritik pada bagian 6:
- Editorial: hook/payoff, nilai tiap segmen, fakta vs opini.
- Sinematografi: framing, variasi shot, gerak kamera, pencahayaan, continuity.
- Editing/motion: ritme, transisi bermotivasi, hierarki gerak, keterbacaan.
- Audio: narasi, ducking musik, ambience, SFX, clipping, fade.
- Platform: safe area, rasio, thumbnail, caption, CTA.
Jangan menandai pemeriksaan visual/audio sebagai lulus jika hasil render tidak tersedia untuk dilihat/didengar.
