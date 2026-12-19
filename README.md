# Videorendering

Tempat merender video buatan skill **studio-video** (SHERLOCOMP, Remotion). Skill menyusun proyek
(`proyek.json`, caption, naskah, media), repo ini yang **merender** lewat GitHub Actions, sehingga
tidak bergantung pada batas waktu/kuota sandbox Claude.

## Isi repo
| Folder | Fungsi |
|---|---|
| `template/`, `scripts/`, `brand/`, `VERSION` | mesin render (salinan dari skill; jaga versinya sama) |
| `proyek/<nama>/` | satu proyek video: `src/proyek.json`, `src/captions.json`, `public/` (narasi, gambar), `CATATAN.md` |
| `masuk/` | alternatif: letakkan `paket-lanjut.zip` (atau `.zip.001 .002`) di sini |
| `hasil/` | keluaran lokal (tidak di-commit); di Actions: artifact + Release |
| `.github/workflows/render.yml` | render otomatis |

## Alur
1. Di Claude: `/studio-video` membuat proyek sampai lolos validasi, lalu mengirimnya ke `proyek/<nama>/`.
2. Push ke `proyek/**` atau `masuk/**` memicu **Render video** (tab Actions). Atau jalankan manual: Actions → Render video → *Run workflow* → isi nama.
3. Hasil: artifact `hasil-video` (30 hari) dan **Release** berisi `video-final.mp4`, thumbnail, dan deskripsi unggahan.

## Render di PC sendiri
Butuh Python 3, Node 22, FFmpeg.

    python scripts/render_repo.py proyek/<nama>      # hasil di hasil/<nama>/
    python scripts/render_repo.py masuk/<nama>.zip

## Catatan
- Media buatan pengguna (narasi, gambar) harus ada di `proyek/<nama>/public/` atau di dalam zip; aset brand sudah ada di `brand/`.
- File web GitHub dibatasi 25 MB per unggahan; lewat `git push` sampai 100 MB.
- Setelah skill diperbarui, salin ulang `template/`, `scripts/`, `brand/`, `VERSION` ke repo ini agar mesin sama.
