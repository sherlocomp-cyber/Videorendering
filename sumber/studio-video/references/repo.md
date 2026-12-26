# Repo videorendering (tempat render)

Skill hanya menyiapkan **satu zip**. Video, thumbnail, dan pemeriksaan mutu dibuat otomatis oleh GitHub Actions di repo
`videorendering`. Jangan merender atau `npm install` di chat.

## Isi repo
    .github/workflows/render.yml   pemicu: berkas baru di jobs/ atau skill/ (atau Run workflow manual)
    .github/workflows/skill.yml    menguji dan membungkus sumber/studio-video menjadi rilis skill-terbaru
    runner/skill.py                rapikan skill/, buka brand dari sumber (atau .skill terbaru)
    runner/bangun.py               impor .skill ke sumber, uji, bungkus
    runner/antrean.py              cari paket, tandai yang gagal, hapus yang selesai
    runner/jalankan.py             buka paket, npm ci, render, pratinjau, periksa, kumpulkan
    sumber/studio-video/           sumber resmi skill
    skill/                         kotak unggah berkas .skill (studio-video)
    jobs/                          kotak unggah <nama>.zip
Brand (logo, opening, musik, sfx) diambil dari sumber/studio-video/brand (atau dari .skill di skill/ bila sumber belum ada).
Hasil tiap pekerjaan muncul di tab **Releases**: `<nama>.mp4`, `thumbnail-9x16/16x9/1x1.jpg`, `deskripsi.txt`, `naskah-suara.txt`
(bila ada), `laporan.txt`, `cek.jpg`, `cek-thumb.jpg`, `periksa.jpg`, `awal.jpg`, `<nama>-paket.zip` (arsip + bahan revisi).

## Mengembangkan dan memperbarui skill
Bila konektor GitHub tersedia dan pengguna minta skill diperbaiki: sumber resmi ada di `sumber/studio-video/` repo itu
(panduan `sumber/PENGEMBANGAN.md`). Baca berkas dari repo, ubah, tulis `BARU.md` (baris pertama `## vX.Y — judul`),
lalu naikkan `VERSI` (terakhir). Workflow "Bangun skill" menyusun CHANGELOG, menyamakan versi package, menjalankan
`uji.py`, lalu menerbitkan rilis `skill-terbaru` hanya bila lulus.
Pemasangan di akun: unduh `studio-video.skill` dari rilis `skill-terbaru`, unggah di claude.ai/plugins (Add > Upload plugin).
Mengunggah `.skill` ke `skill/` mengimpornya ke sumber (versi lebih lama ditolak).
Pemasangan awal repo baru: `python <skill>/scripts/buat_repo.py /mnt/user-data/outputs/repo-videorendering.zip`, ekstrak ke
akar repo (folder `.github` ikut), unggah `.skill` ke `skill/`, lalu Settings > Actions > General > Workflow permissions:
Read and write. Batas unggah web GitHub 25 MB per berkas.

## Tiap video
    python scripts/paket.py /home/claude/<nama> /mnt/user-data/outputs/<nama>.zip [--mode pratinjau]
Pengguna mengunggah zip ke `jobs/` (Add file > Upload files) dan commit. Selesai (kira-kira menit sampai puluhan menit tergantung
durasi) ada rilis baru; paket di `jobs/` dihapus otomatis.

- **Nama paket** = nama pekerjaan. Pakai nama yang sama untuk revisi: potongan yang gambarnya tidak berubah dipakai ulang dari cache
  (ganti thumbnail, musik, atau sfx tidak merender ulang; ganti durasi total, watermark, atau jumlah petunjuk merender ulang semua).
- **`--mode pratinjau`**: hanya validasi + `cek.jpg` + thumbnail (beberapa menit, tanpa render video). Dianjurkan untuk video > 90 detik
  dan setiap kali menulis `src/custom.tsx` baru. Mode `final` (bawaan) membuat semuanya dalam satu run.
- Beberapa zip sekaligus dirender paralel, masing-masing menjadi rilis sendiri.
- Kualitas tidak berubah dibanding render lokal: potongan CRF 14 + JPEG 95, satu kali encode akhir CRF 19 + volume -14 LUFS.
  Pengaman ukuran `batasMB` bawaan 100 (dulu 30 karena batas unggah chat).

## Yang bisa dan tidak bisa dilakukan Claude
Konektor GitHub (bila ada) hanya untuk membaca dan menulis berkas teks. Status Actions dan isi rilis bergantung laporan
pengguna: minta `laporan.txt`/`cek.jpg`/`periksa.jpg`; lanjut di `references/handoff.md`. Jangan menjanjikan lama render.
