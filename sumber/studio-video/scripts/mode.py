#!/usr/bin/env python3
"""mode.py <folder-proyek> <investigasi|tutorial|edukasi|hikmah|promosi>
Pasang gaya mode ke src/proyek.json lalu beri SARAN mutu khas mode itu. Pilihan yang sudah ditulis tidak ditimpa."""
import json, sys

MODE = {  # aksen, musik, volume, pose, label sampul
    "investigasi": ("#8e1b12", "musik-penyelidikan.mp3", .12, "periksa", "KASUS"),
    "tutorial": ("#1f5f99", "musik-investigasi.mp3", .09, "laptop", "TUTORIAL"),
    "edukasi": ("#1f6b4f", "musik-baker-street.mp3", .09, "jelaskan", "BELAJAR"),
    "hikmah": ("#8a5a12", "musik-kabut-london.mp3", .08, "renung", "HIKMAH"),
    "promosi": ("#c2410c", "otomatis", .12, "tawar", "CEK DULU"),
}

def saran(m, ad):
    jenis = [a.get("jenis") for a in ad]
    lama = [a.get("selesai", 0) - a.get("mulai", 0) for a in ad]
    s = []
    if m != "promosi" and jenis[:1] != ["pembuka"]: s.append("adegan pertama sebaiknya 'pembuka'")
    if m != "promosi" and jenis[-1:] != ["penutup"]: s.append("adegan terakhir sebaiknya 'penutup'")
    if m == "investigasi":
        if not {"tersangka", "tebak", "deduksi"} & set(jenis): s.append("ajak penonton menebak: tambah 'tersangka', 'tebak', atau 'deduksi'")
        if "berkas" not in jenis: s.append("tunjukkan bukti dan sumbernya di adegan 'berkas'")
    if m == "tutorial":
        nomor = [a["petunjuk"] for a in ad if a.get("petunjuk")]
        if len(nomor) < 2 or nomor != list(range(1, len(nomor) + 1)): s.append("langkah perlu 'petunjuk' berurutan 1, 2, 3")
        s += [f"adegan {i}: langkah {t:.1f} detik; beri 3-9 detik agar bisa diikuti" for i, (a, t) in enumerate(zip(ad, lama)) if a.get("petunjuk") and not 3 <= t <= 9]
    if m == "edukasi" and not {"tebak", "banding", "timbangan"} & set(jenis): s.append("libatkan penonton: tambah 'tebak', 'banding', atau 'timbangan'")
    if m == "hikmah":
        if "kutipan" not in jenis: s.append("tambah adegan 'kutipan' berisi teks inti")
        s += [f"adegan {i}: terlalu cepat untuk direnungkan ({t:.1f} detik, minimal 4)" for i, t in enumerate(lama) if i and t < 4]
        if sum(1 for a in ad if a.get("sfx")) > 2: s.append("sfx terlalu ramai; maksimal 2")
    if m in ("edukasi", "hikmah"):
        s += [f"adegan {i}: kutipan tanpa sumber (isi 'sub' dengan kitab/surah/perawi)" for i, a in enumerate(ad) if a.get("jenis") == "kutipan" and not a.get("sub")]
    return s

def pasang(d, m):
    aksen, musik, volume, pose, label = MODE[m]
    d.update(mode=m, sinema=True, musik=musik, volumeMusik=volume)
    d.setdefault("warna", {})["aksen"] = aksen
    t = d.get("thumbnail")
    if t: t.setdefault("pose", pose); t.setdefault("label", label)
    for a in d.get("adegan", [])[:1]: a.setdefault("pose", pose)
    if m == "promosi": d.update(watermark="", intro=None)
    return saran(m, d.get("adegan", []))

if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[2] not in MODE: sys.exit(__doc__)
    f, m = f"{sys.argv[1]}/src/proyek.json", sys.argv[2]
    d = json.load(open(f, encoding="utf-8"))
    for x in pasang(d, m): print("SARAN:", x)
    json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"mode {m} terpasang")
