# Mengembangkan skill studio-video

Sumber resmi: `sumber/studio-video/` di repo ini. Ubah di sini, bukan di skill yang terpasang di akun.

1. Baca berkas yang akan diubah dari repo (konektor GitHub), jangan dari salinan lama di akun.
2. Ubah, tulis `sumber/studio-video/BARU.md` (baris pertama `## vX.Y — judul`), lalu naikkan `VERSI` paling akhir.
   CHANGELOG dan versi package disusun otomatis.
3. Tunggu workflow "Bangun skill" hijau di tab Actions (merah = gagal, rilis lama tetap dipakai).
4. Pasang: unduh https://github.com/sherlocomp-cyber/Videorendering/releases/download/skill-terbaru/studio-video.skill
   lalu unggah di claude.ai/plugins > Add > Upload plugin (bila .skill ditolak, pakai studio-video.zip).

## Mengubah sebagian berkas teks besar
Tulis `sumber/tambalan.json`: `[{"berkas": "SKILL.md", "cari": "teks lama (harus muncul tepat sekali)", "ganti": "teks baru"}]`.
Diterapkan saat dibangun, lalu dihapus.

## Berkas besar atau biner: minta pengguna unggah manual
Untuk audio, video, gambar, font, atau perubahan besar yang tidak bisa ditambal:
jangan dipaksa push. Tulis dulu `tambahan/TUJUAN.txt` (`nama -> jalur di dalam studio-video`), lalu minta pengguna
mengunggah berkasnya ke `tambahan/` (Add file > Upload files). Berikan nama berkas persisnya.
Batas web GitHub 25 MB per berkas; yang lebih besar dipecah `nama.001`, `nama.002`, dan digabung otomatis.

Perubahan `runner/` dan `.github/workflows/` dilakukan langsung di akar repo.

## Satu zip untuk banyak berkas (cara yang disarankan)
Buat `paket-repo-<versi>.zip` berisi jalur dari akar repo (`runner/...`, `sumber/...`), sertakan BARU.md dan VERSI.
Pengguna mengunggahnya ke `tambahan/`; semua masuk ke tempatnya bila uji lulus. `.github/workflows/` tetap diunggah manual
(token Actions tidak boleh mengubah workflow).
