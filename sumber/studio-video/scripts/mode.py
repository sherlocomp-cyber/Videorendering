#!/usr/bin/env python3
"""mode.py <folder-proyek> <investigasi|tutorial|edukasi|hikmah|promosi>  -- pasang gaya mode ke src/proyek.json."""
import json, sys

MODE = {  # aksen, musik, volume
    "investigasi": ("#8e1b12", "musik-penyelidikan.mp3", .12),
    "tutorial": ("#1f5f99", "musik-investigasi.mp3", .09),
    "edukasi": ("#1f6b4f", "musik-baker-street.mp3", .09),
    "hikmah": ("#8a5a12", "musik-kabut-london.mp3", .08),
    "promosi": ("#c2410c", "otomatis", .12),
}

if len(sys.argv) != 3 or sys.argv[2] not in MODE: sys.exit(__doc__)
f, m = f"{sys.argv[1]}/src/proyek.json", sys.argv[2]
d = json.load(open(f, encoding="utf-8"))
aksen, musik, volume = MODE[m]
d.update(mode=m, sinema=True, musik=musik, volumeMusik=volume)
d.setdefault("warna", {})["aksen"] = aksen
if m == "promosi": d.update(watermark="", intro=None)
json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"mode {m} terpasang")
