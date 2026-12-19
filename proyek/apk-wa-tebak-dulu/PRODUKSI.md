# Lembar produksi: Tebak Dulu, jebakan APK di WhatsApp
## 1. Dasar
Penonton: pengguna WhatsApp/Android awam, keluarga | Platform: FB Pro (Reels 9:16) | Pesan utama: file .apk dari chat adalah jebakan; kenali 4 cirinya dan tahu langkah darurat | Kenapa ditonton: tebak-tebakan 3 pesan, jawaban ditahan sampai ciri-ciri dibongkar
## 2. Verifikasi
| klaim di layar | jenis | sumber | status |
|---|---|---|---|
| APK = file pemasang aplikasi Android; aplikasi resmi umumnya dari Play Store | fakta | liputan6 (ciri file APK penipuan) | terverifikasi |
| Aplikasi palsu dapat mencuri data pribadi termasuk OTP | fakta | Hipwee 10 Nov 2026, mengutip DJPb Kemenkeu (KPPN Wates) | terverifikasi |
| 4 ciri: berakhiran .apk, pengirim asing/mendesak, minta izin SMS, peringatan sumber tidak dikenal | fakta | Hipwee 10 Nov 2026 | terverifikasi |
| Cara kerja: file dikirim, dipasang, izin SMS, OTP diteruskan, akun diambil alih | fakta | Hipwee (mengutip Alfons Tanujaya, Liputan6) | terverifikasi |
| Modus lain: resi/kurir, surat tilang berupa APK | fakta | detikInet, Antara 11 Des 2026 | terverifikasi |
| 3 kebiasaan aman | fakta | Hipwee (mengutip DJPb) | terverifikasi |
| 5 langkah darurat (matikan internet, hapus aplikasi, hubungi bank, ganti password, pertimbangkan reset) | fakta | Hipwee (mengutip Bank Indonesia) | terverifikasi |
| Pesan 3 "lebih aman" | asumsi/opini editorial | - | diberi label "tetap konfirmasi, bukan jaminan" |
| Teks dialog Android (izin SMS, pemasangan diblokir) | ilustrasi | - | berlabel ILUSTRASI, "teks bisa beda di tiap HP" |
## 3. Konsep dan peta emosi
| babak | emosi | visual utama | musik / suasana / sfx |
|---|---|---|---|
| hook + tebak | penasaran, tegang | 3 mockup chat, hitung mundur 5 | misteri lalu musik-tegang, jam |
| bukti dan ciri | menyelidiki | berkas, kaca pembesar, dialog | investigasi, kaca |
| cara kerja | tegang | jejak, papan benang merah | investigasi, langkah, kertas |
| jawaban | terungkap | stempel JEBAKAN | hening lalu klimaks, stempel |
| solusi dan darurat | lega | langkah, jejak | investigasi, langkah |
| penutup | lega | segel, asisten berlentera | klimaks, perapian |
## 4. Storyboard
22 adegan, 181.6 dtk, rinci di src/proyek.json (kolom vo = naskah suara, out/naskah-suara.txt). Catatan: kedua berkas itu tidak ada di repo Videorendering saat dicek; storyboard di atas dicocokkan dengan contact sheet render (cek.jpg), 22 adegan.
## 5. Inventaris aset
Sudah ada: musik, sfx, suasana, opening-3s, SVG overlay. Digambar: komponen custom chatwa dan dialog (src/custom.tsx). Dari pengguna: rekaman suara (narasi). Prompt gambar: tidak ada.
## 6. Kritik setelah render (3 kelemahan, apa yang diperbaiki)
Dasar: pengamatan contact sheet render (cek.jpg, gambar kecil). Perbaikan nomor 1 dan 2 BELUM dirender ulang; periksa hasilnya setelah render berikutnya.
1. Label ILUSTRASI di adegan chat menempel di pojok bubble pertama dan terasa sempit. DIPERBAIKI di kode: jadi baris sendiri rata kanan di atas daftar pesan (src/custom.tsx, Label dengan opsi alur). Label di adegan dialog tidak diubah.
2. Stempel JEBAKAN / LEBIH AMAN di adegan "Deduksi" menutupi teks pesan. DIPERBAIKI di kode: stempel dipindah ke baris nama pengirim (kanan atas bubble) dan diperkecil dari 54 ke 46.
3. Adegan "Langkah darurat 4-5" hanya berisi 2 butir sehingga bagian bawah layar kosong. BELUM diperbaiki: adegan ini tampaknya dibuat komponen bawaan dan proyek.json, keduanya tidak ada di repo. Opsi: pecah jadi langkah 1-2 / 3-4 / 5, atau tambah ilustrasi.
