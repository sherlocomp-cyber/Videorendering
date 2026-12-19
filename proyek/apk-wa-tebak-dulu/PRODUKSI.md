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
22 adegan, sekitar 125,9 dtk termasuk opening 3 dtk (posisi akhir), rinci di src/proyek.json (kolom vo = naskah suara, naskah-suara.txt). Catatan jujur: proyek.json ini DISUSUN ULANG dari contact sheet render lama (cek.jpg) dan naskah rekonstruksi, karena berkas aslinya hilang saat pindah akun. Durasi asli 181,6 dtk tidak terpulihkan; durasi sekarang dihitung naskah.py dari jumlah kata. Rekaman suara tidak ada: pengguna merekam sendiri mengikuti stempel waktu di naskah.
## 5. Inventaris aset
Sudah ada: musik, sfx, suasana, opening-3s, SVG overlay. Digambar: komponen custom chatwa dan dialog (src/custom.tsx). Dari pengguna: rekaman suara (narasi). Prompt gambar: tidak ada.
## 6. Kritik setelah render (3 kelemahan, apa yang diperbaiki)
Dasar sementara: uji frame (uji_frame.py, 22 dari 22 adegan lolos) dan cek.jpg. Render penuh BELUM dijalankan (menunggu GitHub Actions di repo), jadi gerak, transisi, freeze, dan audio BELUM diperiksa.
1. Label ILUSTRASI menempel di pojok bubble pertama. DIPERBAIKI di kode (custom.tsx, Label baris sendiri); terlihat rapi di uji frame.
2. Stempel JEBAKAN / LEBIH AMAN menutupi teks pesan. DIPERBAIKI (dipindah ke baris pengirim, 54 ke 46); terlihat rapi di uji frame.
3. Adegan "Langkah darurat 4-5" setengah kosong. DIPERBAIKI: dibuat jenis daftar dengan tokoh asisten; terlihat terisi di uji frame.
Masih BELUM: skor rubrik, periksa.py, awal.jpg/periksa.jpg, dan 3 kelemahan setelah render penuh.
