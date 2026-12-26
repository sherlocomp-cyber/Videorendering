# Repo videorendering (tempat render)

Skill hanya menyiapkan **satu zip**. Video, thumbnail, dan pemeriksaan mutu dibuat otomatis oleh GitHub Actions di repo
`videorendering`. Jangan merender atau `npm install` di chat.

## Isi repo
    .github/workflows/render.yml   pemicu: berkas baru di jobs/ atau skill/ (atau Run workflow manual)
    runner/skill.py                pakai .skill terbaru di skill/, hapus yang lama, buka brand dari skill
    runner/antrean.py              cari paket, tandai yang gagal, hapus yang selesai
    runner/jalankan.py             buka paket, npm ci, render, pratinjau, periksa, kumpulkan
    skill/                         kotak unggah berkas .skill (studio-video)
    jobs/                          kotak unggah <nama>.zip
Brand (logo, opening, musik, sfx) TIDAK disalin ke repo: diambil dari .skill terbaru di skill/ tiap render.
Hasil tiap pekerjaan muncul di tab **Releases**: `<nama>.mp4`, `thumbnail-9x16/16x9/1x1.jpg`, `deskripsi.txt`, `naskah-suara.txt`
(bila ada), `laporan.txt`, `cek.jpg`, `cek-thumb.jpg`, `periksa.jpg`, `awal.jpg`, `<nama>-paket.zip` (arsip + bahan revisi).

## Memperbarui skill (tanpa pemasangan ulang)
Pengguna cukup mengunggah berkas `.skill` terbaru ke folder `skill/` (Add file > Upload files > Commit), dari HP pun bisa.
Repo otomatis memakai yang terbaru dan menghapus `.skill` lama serta sisa susunan repo lama. Jangan menyuruh pengguna
menyalin `brand/` atau `runner/` lagi.
Pengecualian: `.github/workflows/` dan `runner/` di repo **tidak** ikut diperbarui lewat `.skill`. Bila CHANGELOG menyebut perubahan di sana,
pengguna mengganti berkasnya sendiri (hasil `buat_repo.py`).
Pemasangan awal repo baru saja: `python <skill>/scripts/buat_repo.py /mnt/user-data/outputs/repo-videorendering.zip`, ekstrak ke akar repo
(folder `.github` ikut), lalu unggah `.skill` ke `skill/`. Pengaturan satu kali: Settings > Actions > General > Workflow permissions: Read and write.
Batas unggah web GitHub 25 MB per berkas: bila `.skill` mendekati itu, kecilkan isinya.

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
Tidak ada akses ke repo dari sini: Claude tidak bisa melihat status Actions atau hasilnya. Pengguna melaporkan atau melampirkan
`laporan.txt`/`cek.jpg`/`periksa.jpg`; lanjut di `references/handoff.md`. Jangan menjanjikan lama render yang pasti: ukur dari run pertama.
