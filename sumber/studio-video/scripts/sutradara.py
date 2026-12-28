"""Padanan template/src/pilihVisual.ts untuk suara dan penilai mutu (kesamaannya diperiksa uji.py)."""
DIGITAL = "grafik angka laptop tombol ponsel sinyal pindai sandi".split()
BUKTI = "peta dokumen papan jaringan berkas tersangka deduksi jejak".split()
NYATA = "produk gejala kriteria cocok jujur ajakan gambar".split()
LATAR = ("kantor", "bukti", "digital", "nyata", "malam")

def latar(a, d):
    tulis = a.get("latar")
    if tulis is None: tulis = d.get("latar")
    if tulis in LATAR: return tulis
    j = a.get("jenis")
    if j in DIGITAL: return "digital"
    if j in BUKTI: return "bukti"
    if j in NYATA: return "nyata"
    if j == "pembuka": return "malam"
    return {"tutorial": "digital", "promosi": "nyata"}.get(d.get("mode"), "kantor")

def _benda(a): return a.get("benda") or a.get("ilustrasi")

def transisi(ad, i):
    a = ad[i]; s = ad[i - 1] if i else None
    t = a.get("transisi")
    if t and t != "biasa": return t
    lama = "sapu" if i % 2 else "balik"
    if t == "biasa" or s is None: return lama
    j = a.get("jenis")
    if _benda(a) and _benda(a) == _benda(s): return "fokus"
    if s.get("jenis") in ("jam", "peta", "dokumen"): return "selam"
    if j in ("penutup", "ajakan"): return "tarik"
    if j == "kutipan": return "fokus"
    if a.get("cap"): return "cahaya"
    if j in DIGITAL or j == "dokumen": return "dorong"
    if j in ("banding", "lini", "langkah"): return "geser"
    giliran = ["sapu", "dorong", "balik", "geser", "fokus"]
    tadi = transisi(ad, i - 1); k = (i - 1) % len(giliran)
    return giliran[(k + 1) % 5] if giliran[k] == tadi else giliran[k]
