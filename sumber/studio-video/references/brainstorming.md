# Brainstorming di awal (satu putaran)

Tujuannya: pengguna memilih **cerita**, bukan mengisi formulir. Orang sulit menjawab "mau video
seperti apa?" tetapi mudah menunjuk satu dari tiga konsep yang sudah jadi. Jadi datang membawa usulan.

## 0. Tidak ada audio dan tidak ada transkrip?
Jalankan `riset-topik.md` dulu. Konsep baru ditawarkan setelah pengguna memilih topik dari hasil riset.

## 1. Pahami dulu, sebelum bertanya
Baca semua yang sudah ada: pesan pengguna, transkrip, gambar, durasi audio. Catat yang sudah
terjawab (topik, platform, durasi, penonton); hal itu tidak boleh ditanyakan lagi. Topik bergantung
pada fakta terkini: satu pencarian web dulu, supaya konsepnya tidak berdiri di atas info basi.

## 2. Tawarkan 3 konsep
Tiap konsep maksimal 4 baris, konkret untuk topik ini:

    A. Tersangka di Ruang Tamu  (rekomendasi)
    Hook: "Ada orang ke-6 di WiFi rumahmu."
    Alur: angka janggal → 3 tersangka → penonton menebak → cara mengusirnya
    Kenapa kena: penonton langsung ingin mengecek router sendiri

Ketiganya harus beda **mekanisme**, bukan beda kata. Pilih tiga yang paling cocok dari:
- Kasus: misteri → tersangka → deduksi (adegan kasus, tersangka, deduksi)
- Tebak dulu: penonton ditantang, jawaban ditahan (tebak, sorot)
- Kesalahan fatal: akibat dulu, mundur ke penyebab (telegram, papan)
- Investigasi langkah: tutorial sebagai penyelidikan (jejak, langkah)
- Mitos vs bukti: keyakinan umum diadili (banding, berkas)
- Surat/pengakuan: diceritakan orang pertama (telegram, kutipan)

Uji sebelum dikirim: bila topiknya diganti dan konsepnya masih bisa dipakai utuh, konsep itu generik;
tulis ulang. Hook tidak membocorkan jawaban. Jangan mengarang angka atau fakta demi hook; yang belum
diverifikasi tidak masuk hook. Tandai satu rekomendasi.

Bila ada narasi/transkrip, isi cerita sudah terkunci: tiga konsep itu menjadi tiga **cara
membungkusnya** (hook di layar + urutan visual), tanpa mengubah kata-kata narator.

## 3. Tanyakan sisanya, sekali jalan
Konsep ditulis di pesan, lalu pertanyaan sebagai tombol bila ada alatnya (tanpa alat: bernomor,
bisa dijawab "B, 2, 1"). Maksimal 3, lewati yang sudah terjawab:
1. Konsep: A | B | C
2. Platform + durasi: TikTok/Reels 30 dtk | TikTok/Reels 60 dtk | YouTube Shorts | YouTube panjang
3. Musik: Sinematik otomatis (rekomendasi) | Tegang dari awal sampai akhir | Tanpa musik, pakai lagu TikTok

Penonton tidak jelas dan itu mengubah isi (anak SD vs teknisi): boleh menggantikan salah satu di atas.
Tutup dengan satu baris bawaan yang boleh diubah: gaya sinema, opening 3 detik, caption bila ada
narasi, watermark SHERLOCOMP. Lalu **berhenti dan tunggu jawaban**.

## 4. Sesudah dijawab
- "Terserah" / "gas" / "otomatis": ambil semua rekomendasi, langsung kerja.
- "A tapi hook-nya C": gabungkan, jangan bertanya ulang.
- "Kurang" / tidak cocok semua: 3 konsep baru dari mekanisme yang belum dipakai.
- Dari awal pengguna sudah memberi konsep lengkap atau bilang langsung buat: lewati brainstorming.
- Belum punya topik sama sekali: ide topik berasal dari `riset-topik.md`, bukan dari ingatan.
- Tulis pilihan yang disepakati di `PRODUKSI.md`; storyboard dibangun dari situ.

## Pemetaan teknis
Musik: otomatis = `"musik":"otomatis"`; tegang = `"musik":"musik-tegang.mp3"`; tanpa = `"musik":null`.
Ukuran: 9:16 video pendek, 16:9 YouTube panjang, 4:5 feed FB.
Opening 3 detik: `"intro": {"file":"opening-3s.mp4","latar":"0xf0ede6"}` (bawaan template). Penuh 15
detik hanya bila diminta: `mulai` 0, hapus `durasi`, `latar` "black".
