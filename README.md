# Videorendering

Tempat merender video buatan skill **studio-video** (SHERLOCOMP, Remotion). Claude hanya membuat
**satu berkas `<judul>.zip`**; Anda mengunggahnya ke `masuk/`, GitHub Actions yang merender.

## Cara pakai (tiga langkah)
1. Di Claude, selesaikan video lewat `/studio-video`. Claude menyerahkan `<judul-video>.zip`.
2. Di repo ini: folder **masuk/** > **Add file** > **Upload files** > pilih zip > **Commit changes**.
   (Batas unggah web 25 MB per berkas; Claude sudah menjaga zip di bawah itu.)
3. Buka tab **Actions** (render ±7 detik per detik video) lalu **Releases**: unduh `video-final.mp4`,
   thumbnail, dan `deskripsi.txt` (teks unggahan).

## Perapihan otomatis (atur di `retensi.json`)
| Pengaturan | Bawaan | Arti |
|---|---|---|
| `versi_per_judul` | 2 | Unggah ulang judul yang sama: versi baru jadi utama, versi sebelumnya diberi `[CADANGAN]`, yang lebih lama **dihapus**. `0` = simpan semua. |
| `maks_total_rilis` | 10 | Total Release video yang disimpan; yang terlama dihapus. `0` = tanpa batas. |
| `hapus_zip_masuk` | true | Zip di `masuk/` dihapus setelah berhasil (cadangannya ada di Release sebagai `<judul>-proyek.zip`). Bila gagal, dipindah ke `gagal/`. |

Tombol manual: **Actions > Bersihkan rilis lama > Run workflow** menerapkan aturan di atas ke Release yang sudah ada.
Artifact Actions hanya disimpan 3 hari. Catatan: zip yang pernah diunggah tetap ada di riwayat git
(ukuran repo bisa tumbuh); Release tidak menambah ukuran repo.

## Isi repo
| Path | Fungsi |
|---|---|
| `masuk/` | kotak masuk zip dari Claude |
| `gagal/` | zip yang gagal dirender (dibuat otomatis); unggah ulang setelah diperbaiki |
| `retensi.json` | aturan hapus/cadangan |
| `template/`, `scripts/`, `brand/`, `VERSION` | mesin render (salinan skill; jaga versinya sama) |
| `scripts/rapikan_aset.py` | menyamakan volume audio brand (musik -20, suasana -24 LUFS, efek puncak -3 dBFS) dan mengecilkan logo; dijalankan otomatis oleh `render.yml` sebelum render, hasilnya tidak di-commit |
| `proyek/<nama>/` | alternatif lama: folder proyek (juga memicu render) |
| `.github/workflows/` | `render.yml` (render + rilis + rapikan), `bersih.yml` (bersihkan manual) |

## Render di PC sendiri
Butuh Python 3, Node 22, FFmpeg:

    python scripts/render_repo.py masuk/<judul>.zip      # hasil di hasil/<judul>/

Setelah skill diperbarui, salin ulang `template/`, `scripts/`, `brand/`, `VERSION` ke repo ini agar mesin sama.
Opsional di PC sendiri: `python scripts/rapikan_aset.py` (mengubah `brand/audio` di tempat; Git bisa mengembalikannya).
