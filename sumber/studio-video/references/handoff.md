# Lanjut dan revisi

Satu zip adalah seluruh proyek (mesin, skrip, asset, `proyek.json`, `CATATAN.md`). Tidak ada "paket lanjut" terpisah.
Setelah render sukses, repo videorendering menyimpan salinannya di Releases sebagai `<nama>-paket.zip`
(paket di `jobs/` sendiri dihapus otomatis). Brand tidak ada di dalamnya: sudah ada di repo.

## Melanjutkan di chat atau akun lain
    unzip -o <nama>-paket.zip -d /home/claude/<nama>
    cd /home/claude/<nama>
Baca `CATATAN.md` saja, sebut posisi dalam 2 kalimat, kerjakan "Langkah berikutnya". Jangan brainstorming ulang.
Tidak perlu npm. Mesin gambar ikut tersimpan di zip, jadi proyek lama tidak otomatis berubah saat skill diperbarui.
Bila `VERSI` proyek lebih lama dari skill (atau pengguna minta tampilan baru, mis. lebih terang):

    python <skill>/scripts/siapkan.py /home/claude/<nama> --perbarui-mesin

Isi proyek tidak disentuh; render berikutnya mengulang semua potongan. Nama aset brand divalidasi dari `brand.txt` di proyek
(proyek lama tanpa berkas itu hanya dicocokkan polanya).

## Revisi dari hasil render
Pengguna membawa `laporan.txt` dan/atau gambar `cek.jpg`, `cek-thumb.jpg`, `periksa.jpg`, `awal.jpg` dari rilis (gambar bisa
dilihat dengan `view`/langsung di chat). Urutan:
1. Baca baris `MASALAH` dan `CEK` di laporan; lihat gambar (teks terpotong, karakter menutupi teks, kontras, adegan kosong).
2. Ubah `src/proyek.json` seperlunya (sedikit-sedikit), `python scripts/cek.py . --statis`.
3. Catat kelemahan yang terlihat di `PRODUKSI.md` bagian 6.
4. `python scripts/paket.py . /mnt/user-data/outputs/<nama>.zip` dengan **nama yang sama**. Potongan yang gambarnya tidak berubah
   dipakai ulang dari cache repo (rincian di `repo.md`).

## Kuota hampir habis
Berhenti, perbarui `CATATAN.md`, jalankan `paket.py`, `present_files` zipnya saja.
