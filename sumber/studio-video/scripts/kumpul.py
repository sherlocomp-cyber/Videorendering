#!/usr/bin/env python3
"""Paket PC: salin hasil render ke SATU folder, satu subfolder per video, dinamai judul videonya.
Lokasi: <folder pengguna>/Videos/Hasil Studio Video/<judul>/ (ubah dengan variabel STUDIO_HASIL)."""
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
        calon, i = judul, 1
        while True:  # judul sama tetapi video lain: jangan saling menimpa
            tujuan = os.path.join(induk, calon)
            tanda = os.path.join(tujuan, ".paket")
            if not os.path.exists(tujuan): break
            if os.path.exists(tanda):
                with open(tanda, encoding="utf-8") as f:
                    if f.read() == nama: break  # revisi video yang sama
            i += 1; calon = f"{judul} ({i})"
        os.makedirs(tujuan, exist_ok=True)
        with open(tanda, "w", encoding="utf-8") as f: f.write(nama)
        shutil.copy2(video, os.path.join(tujuan, calon + ".mp4"))
        for f in glob.glob(f"{glob.escape(P)}/out/thumbnail-*.jpg"): shutil.copy2(f, tujuan)
        for f in ("deskripsi.txt", "naskah-suara.txt"):
            for asal in (f"{P}/{f}", f"{P}/out/{f}"):
                if os.path.exists(asal): shutil.copy2(asal, os.path.join(tujuan, f)); break
        print(f"HASIL DIKUMPULKAN: {tujuan}")
    except OSError as e:  # video tetap ada di out/ walau penyalinan gagal
        print(f"PERINGATAN: hasil tidak bisa disalin ({e}). Ambil di {video}")
