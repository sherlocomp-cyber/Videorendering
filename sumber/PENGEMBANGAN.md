# Mengembangkan skill studio-video

Sumber resmi: `sumber/studio-video/` di repo ini. Ubah di sini, bukan di skill yang terpasang di akun.

1. Baca berkas yang akan diubah dari repo (konektor GitHub), jangan dari salinan lama di akun.
2. Ubah, tulis `sumber/studio-video/BARU.md` (baris pertama `## vX.Y — judul`), lalu naikkan `VERSI` paling akhir.
   CHANGELOG dan versi package disusun otomatis.
3. Tunggu workflow "Bangun skill" hijau di tab Actions (merah = `uji.py` gagal, rilis lama tetap dipakai).
4. Pasang: unduh https://github.com/sherlocomp-cyber/Videorendering/releases/download/skill-terbaru/studio-video.skill
   lalu unggah di claude.ai/plugins > Add > Upload plugin (bila .skill ditolak, pakai studio-video.zip).

Berkas biner (audio, video, gambar di brand/) tidak bisa dikirim lewat konektor: ganti dengan unggah manual di web GitHub.
Perubahan `runner/` dan `.github/workflows/` dilakukan langsung di akar repo.
