# Masalah umum (render di repo videorendering)
Log lengkap: tab Actions di repo, klik run terbaru, lalu job `render`. Gambar diagnosis (`cek.jpg`, dll.) ada di Artifacts
(tersimpan 7 hari) walaupun render gagal. Potongan yang sudah jadi tidak hilang: jalankan lagi (Re-run jobs).

| Gejala | Penyebab dan perbaikan |
|---|---|
| Actions tidak berjalan setelah unggah | Berkas harus di `jobs/` dan berakhiran `.zip` (atau `.zip.001`). Cek tab Actions aktif dan workflow `Render video` ada. Bisa dijalankan manual: Actions > Render video > Run workflow. |
| `folder brand/ di repo belum ada` | Pasang `repo-videorendering.zip` (lihat `references/repo.md`). |
| `storyboard tidak lolos validasi` | Baris di atasnya menyebut adegan dan masalahnya (celah waktu, sfx/musik tak dikenal, file tidak ada). Perbaiki di proyek.json, paketkan ulang. |
| Gagal di langkah bundel (error TypeScript/webpack) | Hampir selalu `src/custom.tsx` buatan baru. Perbaiki sintaks; untuk animasi baru kirim dulu dengan `--mode pratinjau`. |
| `npm ci gagal` | Biasanya gangguan jaringan sesaat: Re-run jobs. Versi semua paket remotion harus sama persis di `package.json`. |
| Chrome gagal jalan / kehabisan memori | Di job log cari `concurrency`. Kurangi paralelisme: di `runner/jalankan.py` ganti `os.cpu_count()` dengan `2`. |
| `periksa.py` melapor `MASALAH: ... MB` | Atur `"batasMB"` atau naikkan `"crf"` di proyek.json (bawaan 19; batasMB bawaan 100). |
| Video klip pengguna gagal dibaca | Konversi dulu ke mp4 H.264 dengan ffmpeg sebelum dimasukkan paket. |
| Format audio aneh (opus/m4a) | Boleh dipakai; bila gagal, `ffmpeg -i in out.mp3`. |
| Paket > 24 MB | `paket.py` memecah jadi `.zip.001, .002`; unggah semuanya ke `jobs/`. |
| Render ulang terasa lama | Pakai nama paket yang sama. Cache potongan per nama; mengganti nama berarti mulai dari nol. |
