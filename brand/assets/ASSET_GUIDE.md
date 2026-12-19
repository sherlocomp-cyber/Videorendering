# Pustaka aset visual SHERLOCOMP — v2.1

Semua SVG transparan, viewBox 100×100, stroke konsisten, warna tinta `#24211d` dan aksen `#a87b14`. Dapat diubah warna dan ukurannya tanpa pecah.

## Aset investigasi
| Aset | Fungsi | Hindari |
|---|---|---|
| kaca-pembesar | menyorot detail | menutupi label penting |
| sidik-jari | identitas/jejak | menjadi dekorasi tanpa makna |
| pin-bukti | lokasi/fakta | dipakai untuk opini |
| berkas | pembuka/ringkasan | mengulang kartu judul |
| jam-saku | waktu/hitung mundur | timer palsu |
| benang-merah | hubungan sebab-akibat | menghubungkan lebih dari 4 simpul |
| kunci | keamanan/solusi | klaim keamanan absolut |
| cap-terpecahkan | payoff | muncul sebelum bukti |

## Aset teknologi dan tutorial
| Aset | Fungsi |
|---|---|
| smartphone | ponsel/aplikasi |
| kamera | foto, video, pemindaian |
| wifi | konektivitas/jaringan |
| baterai | daya/penghematan |
| cloud | sinkronisasi/penyimpanan daring |
| perisai | privasi/keamanan |
| ai-chip | AI/pemrosesan |
| dokumen-scan | scan/OCR/PDF |
| cek | langkah berhasil |
| peringatan | risiko/perhatian |
| panah-alur | perpindahan/proses |
| timeline | urutan/waktu |

## Prinsip art direction
- Visual harus menjelaskan topik; elemen detektif adalah aksen brand, bukan kostum wajib di setiap adegan.
- Satu hero visual per layar; ikon pendamping maksimal dua.
- Gunakan ikon hanya bila memperjelas makna. Jangan mengulang ikon yang sama di adegan berurutan kecuali menunjukkan perubahan.
- Jaga ruang aman: 8% kiri/kanan, 12% atas, 24% bawah untuk format vertikal; jangan letakkan teks penting di sisi kanan.
- Aset SVG bukan bukti faktual. Sumber klaim tetap dicatat di `PRODUKSI.md`.
- `preview-assets.png` adalah lembar aset awal; ikon tambahan dapat dilihat melalui file SVG masing-masing.

## Pemakaian langsung di Remotion
`siapkan.py` menyalin folder ini ke `public/assets/`. Import komponen `OverlayAset` dari `src/OverlayAset.tsx`, lalu gunakan `<OverlayAset nama="smartphone" ukuran={240} />`. Daftar nama tersedia pada `DAFTAR_OVERLAY`. Komponen hanya menampilkan overlay; posisi dan animasi tetap diatur komposisi adegan.
