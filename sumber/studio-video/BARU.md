## v40.3 — Ornamen bergerak dan saran mutu per mode
- Ornamen tiap mode bergerak halus; sampul (frame pertama) tetap utuh.
- `scripts/mode.py` mengisi pose dan label sampul bawaan (pilihan yang sudah ditulis tidak ditimpa) dan memberi SARAN khas mode.
- Repo: revisi yang diunggah saat render berjalan tidak lagi ikut terhapus; paket gagal ditandai `.gagal` dan tidak diulang sampai ada perubahan (`runner/antrean.py`, `render.yml`).
- Satu zip `paket-repo*.zip` di `tambahan/` memasang semua berkas runner/ dan sumber/ ke tempatnya.
