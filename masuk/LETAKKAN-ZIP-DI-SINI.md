# Kotak masuk render

Unggah satu berkas `<judul-video>.zip` dari Claude ke folder ini
(**Add file > Upload files**, lalu **Commit changes**). Render berjalan otomatis di tab **Actions**.

- Selesai: video ada di **Releases** (video, thumbnail, deskripsi, zip proyek sebagai cadangan).
- Zip di folder ini dihapus otomatis setelah berhasil; bila gagal, dipindah ke `gagal/`.
- Unggah ulang judul yang sama = video baru; versi sebelumnya jadi `[CADANGAN]`, yang lebih lama dihapus (atur di `retensi.json`).
