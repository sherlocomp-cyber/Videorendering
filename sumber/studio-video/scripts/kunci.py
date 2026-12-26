"""Kunci cache render. Dua kunci terpisah:
- bundel   : semua isi proyek (thumbnail membaca proyek.json dari bundel, jadi apa pun yang berubah dibangun ulang)
- potongan : hanya yang memengaruhi GAMBAR potongan itu. Suara, thumbnail, dan opening dipasang sesudah potongan jadi.
Bidang di daftar bawah tidak boleh dibaca komponen gambar (src/*.tsx); bila mulai dibaca, keluarkan dari daftar."""
import glob, hashlib, json, os

HANYA_PROYEK = {"thumbnail", "sampul", "musik", "volumeMusik", "volumeSuasana", "volumeSfx", "suasana", "efek",
                "narasi", "intro", "platform", "crf", "batasMB"}
HANYA_ADEGAN = {"sfx", "sfxTunda", "musik", "suasana", "vo"}
SUARA = (".mp3", ".wav", ".m4a", ".aac", ".ogg")
REMBES = 16  # frame rembesan halaman (sama dengan REMBES di src/tinta.tsx)

def sha(*bagian):
    h = hashlib.sha1()
    for b in bagian: h.update(b if isinstance(b, bytes) else str(b).encode())
    return h.hexdigest()

def teks(x): return json.dumps(x, sort_keys=True, ensure_ascii=False)

def berkas(pola, kecuali=(), tanpa_suara=False):
    h = hashlib.sha1()
    for f in sorted(glob.glob(pola)):
        n = os.path.basename(f)
        if n in kecuali or os.path.isdir(f) or (tanpa_suara and n.lower().endswith(SUARA)): continue
        h.update(n.encode()); h.update(open(f, "rb").read())
    return h.hexdigest()

def bundel(P, d, total, per):
    return sha(berkas(f"{P}/src/*", kecuali=("proyek.json",)), berkas(f"{P}/public/*"), teks(d), total, per)

def potongan(P, d, total, per):
    """Kembalikan fungsi kunci(i) untuk potongan ke-i (mulai 1)."""
    fps, n, ad = d["fps"], per * d["fps"], d["adegan"]
    umum = sha(berkas(f"{P}/src/*", kecuali=("proyek.json",)), berkas(f"{P}/public/*", tanpa_suara=True),
               teks({k: v for k, v in d.items() if k != "adegan" and k not in HANYA_PROYEK}), total, per,
               # pelacak petunjuk di tiap layar memakai jumlah petunjuk seluruh video
               sum(1 for a in ad if a.get("petunjuk")))
    def kunci(i):
        s0, e0 = (i - 1) * n, min(i * n, total) - 1
        idx = [k for k, x in enumerate(ad) if x["mulai"] * fps <= e0 and x["selesai"] * fps + REMBES >= s0] or [len(ad) - 1]
        awal = max(0, min(idx) - 1)  # adegan sebelumnya ikut: rembesan halaman baru menimpa halaman lama
        dekat = [{k: v for k, v in a.items() if k not in HANYA_ADEGAN} for a in ad[awal: max(idx) + 1]]
        # nomor adegan dan posisi terakhir ikut memengaruhi gambar (benih acak, redup penutup)
        return sha(umum, awal, max(idx) == len(ad) - 1, teks(dekat))
    return kunci
