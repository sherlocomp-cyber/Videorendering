# Tanpa audio dan transkrip: rancang bersama, suara direkam pengguna di medsos

## 1. Riset topik, lalu brainstorming
Mulai dari `riset-topik.md`: tampilkan tutorial HP/laptop yang paling dicari per medsos, tunggu pilihan.
Sesudah topik dipilih, ikuti `brainstorming.md`: 3 konsep cerita dulu, lalu pertanyaan singkat (durasi 60 detik adalah
rekomendasi bila belum disebut). Berhenti setelah bertanya; lanjut begitu dijawab.

## 2. Riset dan garis besar
Tutorial/fakta terkini: verifikasi dengan pencarian web (nama menu, urutan, versi). Minta
screenshot bila tampilan aplikasi penting; tanpa itu pakai ilustrasi, jangan memalsukan layar.
Tampilkan garis besar singkat: hook, langkah, kesalahan umum, rangkuman, ajakan.

## 3. Buat lengkap
Tulis `proyek.json` dengan `"narasi": null` dan tiap adegan punya `vo` (kalimat yang akan
direkam, bahasa lisan). `durasi` = minimum opsional. Lalu:

    python scripts/naskah.py .     # mengisi mulai/selesai, membuat out/naskah-suara.txt

Total harus mendekati durasi pilihan; kalau lewat, pangkas `vo`. Video harus **tetap dipahami
tanpa suara**: inti tiap adegan tertulis di layar. Caption mati (bawaan) karena rekaman pengguna
tidak akan pas per kata; nyalakan bila diminta (buat `captions.json` dari vo dengan waktu.py
`--durasi`). Lanjut ke langkah 4-7. Jangan berhenti menunggu audio.

Saran rekam: putar video di editor TikTok/CapCut, baca naskah mengikuti stempel waktu. Musik sinematik
sudah ikut di video; bila pengguna ingin lagu dari pustaka aplikasi, render dengan `"musik": null`.
