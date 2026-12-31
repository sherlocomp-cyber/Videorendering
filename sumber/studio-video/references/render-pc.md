# Render di PC pengguna
Dipakai hanya bila pengguna memintanya; bawaan tetap repo videorendering.

## Paket
    python <skill>/scripts/paket.py <proyek> /mnt/user-data/outputs/<nama>-pc.zip --pc
Jalankan `paket.py` milik skill (bukan salinan di proyek): aset brand dan mesin render diambil dari skill.

## Langkah untuk pengguna (Windows)
1. Sekali saja, di Command Prompt: `winget install OpenJS.NodeJS.LTS`, `winget install Python.Python.3.12`,
   `winget install Gyan.FFmpeg`. Tutup jendelanya.
2. Ekstrak zip (jangan menjalankan dari dalam zip; hindari folder OneDrive).
3. Klik dua kali `RENDER.bat`. Butuh internet saat pertama kali.
4. Semua video terkumpul dalam SATU folder `Videos\Hasil Studio Video\` sebagai `<judul video>.mp4`, tanpa folder per
   video. Thumbnail dan deskripsi ada di subfolder `Pendukung`. Salinan asli tetap di `out\`.

## Beberapa video sekaligus
Buat paket PC tiap video, lalu satukan dan serahkan hanya zip gabungannya:
    python <skill>/scripts/gabung_pc.py /mnt/user-data/outputs/video-gabungan-pc.zip <a>-pc.zip <b>-pc.zip
Pengguna cukup klik `RENDER-SEMUA.bat`. Pakai ini juga bila prompt meminta menulis RENDER-SEMUA.bat sendiri.
macOS/Linux: `sh render.sh` (Linux memakai CPU; tambah `--gpu ya` untuk mencoba GPU).

## Pilihan
`RENDER.bat --konkurensi 2` bila PC hang atau kehabisan memori; `RENDER.bat --gpu tidak` bila gambar rusak.
Encoder GPU tidak memakai pengaturan mutu yang sama persis dengan libx264: untuk hasil identik dengan repo pakai `--gpu tidak`.

## Diagnosis
- Judul jendela diawali "Select": tekan Esc (versi v57 sudah mematikan penyebabnya).
- Cek GPU di Task Manager; Chrome bisa menggambar lewat CPU walau tertulis `angle`.
- Berhenti di tengah: jalankan lagi, potongan yang jadi di `out\segmen` dipakai ulang.
Jangan menjanjikan lama render; jalur yang belum pernah dicoba di perangkat pengguna disebut belum teruji.
