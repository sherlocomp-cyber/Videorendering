#!/usr/bin/env python3
"""Paket PC: semua video masuk SATU folder, dinamai judul videonya (tanpa subfolder per video).
Lokasi: <folder pengguna>/Videos/Hasil Studio Video/<judul>.mp4 (ubah dengan variabel STUDIO_HASIL).
Thumbnail, deskripsi, dan naskah suara: subfolder Pendukung, diawali judul yang sama."""
import glob, os, re, shutil

def aman(teks):
    s = re.sub(r'[<>:"/\\|?*\x00-\x1f]+', " ", str(teks or ""))
    s = " ".join(s.split())[:80].strip(" .")
    return "" if re.fullmatch(r"(?i)(con|prn|aux|nul|com\d|lpt\d)(\..*)?", s) else s

def kumpul(P, video, d):
    try:
        with open(f"{P}/PAKET-PC", encoding="utf-8") as f: nama = f.read().strip()
        judul = aman(d.get("judul")) or nama
        induk = os.environ.get("STUDIO_HASIL") or os.path.join(os.path.expanduser("~"), "Videos", "Hasil Studio Video")
        lain = os.path.join(induk, "Pendukung")
        os.makedirs(lain, exist_ok=True)
        calon, i = judul, 1
        while True:  # judul sama tetapi video lain: jangan saling menimpa
            tujuan = os.path.join(induk, calon + ".mp4")
            tanda = os.path.join(lain, calon + ".paket")
            if not os.path.exists(tujuan): break
            if os.path.exists(tanda):
                with open(tanda, encoding="utf-8") as f:
                    if f.read() == nama: break  # revisi video yang sama
            i += 1; calon = f"{judul} ({i})"
        with open(tanda, "w", encoding="utf-8") as f: f.write(nama)
        shutil.copy2(video, tujuan)
        for f in glob.glob(f"{glob.escape(P)}/out/thumbnail-*.jpg"):
            shutil.copy2(f, os.path.join(lain, f"{calon} - {os.path.basename(f)}"))
        for f in ("deskripsi.txt", "naskah-suara.txt"):
            for asal in (f"{P}/{f}", f"{P}/out/{f}"):
                if os.path.exists(asal): shutil.copy2(asal, os.path.join(lain, f"{calon} - {f}")); break
        print(f"HASIL DIKUMPULKAN: {tujuan}")
    except OSError as e:  # video tetap ada di out/ walau penyalinan gagal
        print(f"PERINGATAN: hasil tidak bisa disalin ({e}). Ambil di {video}")
