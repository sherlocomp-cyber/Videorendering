"""Usulan jenis adegan dari kalimat narasi (dipakai waktu.py).
Hanya saran berbasis kata kunci: keputusan akhir tetap di storyboard (references/storyboard.md)."""
import re

JAM = r"\b(?:jam|pukul)\s*\d{1,2}(?:[.:]\d{2})?|\b\d{1,2}[.:]\d{2}\b"
ANGKA = r"\d+(?:[.,]\d+)?\s*(?:%|persen\b|ribu\b|juta\b|miliar\b|triliun\b)"
# urutan = prioritas: yang paling spesifik dulu
ATURAN = [
    ("tebak", r"\btebak|\bcoba (?:pikir|tebak)|\bmenurut (?:kamu|anda|kalian)"),
    ("pindai", r"penipu|phishing|\b(?:sms|chat|whatsapp|pesan)\b.*\b(?:tipu|hadiah|otp|tautan|link|apk)"),
    ("sandi", r"\b(?:kata )?sandi\b|\bpassword\b"),
    ("jaringan", r"\bwi-?fi\b.*\b(?:terhubung|tersambung|numpang|perangkat|siapa)|perangkat (?:asing|tak dikenal)"),
    ("sinyal", r"\brouter\b|\bsinyal\b|jangkauan"),
    ("ponsel", r"\bpengaturan\b|\bsetelan\b|\b(?:buka|ketuk|klik|pilih|tekan)\b.*\b(?:menu|aplikasi|tombol)\b"),
    ("dokumen", r"\b(?:surat|nota|struk|kuitansi|pengumuman|tagihan|dokumen)(?:nya)?\b"),
    ("peta", r"\brute(?:nya)?\b|\bperjalanan(?:nya)?\b|\bdari\b.+\b(?:ke|menuju)\b\s+(?:stasiun|toko|rumah|kantor|sekolah|pasar|jembatan|kota)"),
    ("banding", r"\bdibanding|\bbedanya\b|\bsalah\b.*\bbenar\b"),
    ("tersangka", r"\btersangka\b|\bpelaku(?:nya)?\b|\bpenyebab"),
    ("lini", r"\bpertama\b.*\b(?:kedua|lalu|kemudian)\b|\bdulu\b.*\bsekarang\b"),
    ("deduksi", r"^(?:jadi|artinya|kesimpulannya)\b"),
    ("papan", r"\bkarena\b|\bsebabnya\b|\bciri"),
]
AJAKAN = r"\bkomentar|\bikuti\b|\bfollow\b|\bbagikan\b|\bsimpan video"
SEKALI = {"jam", "dokumen", "peta", "tersangka", "tebak"}  # adegan detektif maks. 1x per video pendek

def waktu_disebut(t):
    return {re.sub(r"^(?:jam|pukul)\s*", "", x.lower()).replace(":", ".") for x in re.findall(JAM, t, re.I)}

def calon(t):
    k = t.lower().strip()
    if len(waktu_disebut(k)) >= 2: yield "jam"
    for jenis, pola in ATURAN:
        if re.search(pola, k): yield jenis
    n = len(re.findall(ANGKA, k))
    if n: yield "grafik" if n >= 2 else "angka"

def saran(kalimat, pendek=True):
    """kalimat: list teks berurutan. Hasil: list jenis atau None (pilih sendiri), sepanjang kalimat."""
    hasil, dipakai = [], set()
    for i, t in enumerate(kalimat):
        if i == 0: j = "pembuka"
        elif i == len(kalimat) - 1 and re.search(AJAKAN, t, re.I): j = "penutup"
        else:
            lalu = hasil[-1] if hasil else None
            j = next((c for c in calon(t) if c != lalu and not (pendek and c in SEKALI and c in dipakai)), None)
            # kesaksian dan bukti sering diucapkan di dua kalimat berurutan
            if not j and i > 1 and "jam" not in dipakai:
                a, b = waktu_disebut(kalimat[i - 1]), waktu_disebut(t)
                if len(a) == 1 and len(b) == 1 and a != b: j = "jam"
        hasil.append(j); dipakai.add(j)
    return hasil
