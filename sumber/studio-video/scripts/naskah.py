#!/usr/bin/env python3
"""naskah.py <proyek>  -- mode tanpa audio. Atur waktu tiap adegan dari bidang "vo" (dan "durasi" minimum),
lalu tulis out/naskah-suara.txt berstempel waktu untuk direkam manual di aplikasi medsos."""
import json, os, sys
from umum import baca
from promo import teks_adegan
P = os.path.abspath(sys.argv[1]); d = baca(P); t = 0.0
for a in d["adegan"]:
    layar = " ".join(str(a.get(k, "")) for k in ("teks", "sub", "salah", "benar", "rahasia", "kesimpulan")) + " " + " ".join(a.get("butir", [])) + " " + " ".join(teks_adegan(a))
    perlu = max(len(a.get("vo", "").split()) / 2.2 + 0.5, len(layar.split()) / 3 + 1, a.get("durasi", 5 if a.get("jenis") == "tebak" else 2))
    a["mulai"], a["selesai"] = round(t, 1), round(t + perlu, 1); t = a["selesai"]
offset = 0
if d.get("intro"):
    penuh = 3.0 if d["intro"].get("file") == "opening-3s.mp4" else 15.2
    offset = d["intro"].get("durasi") or penuh - d["intro"].get("mulai", 0)
json.dump(d, open(f"{P}/src/proyek.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
os.makedirs(f"{P}/out", exist_ok=True)
jam = lambda s: f"{int(s)//60:02}:{int(s)%60:02}"
baris = [f"[{jam(a['mulai']+offset)}-{jam(a['selesai']+offset)}] {a['vo']}" for a in d["adegan"] if a.get("vo")]
open(f"{P}/out/naskah-suara.txt", "w", encoding="utf-8").write("\n".join(baris) + "\n")
print("\n".join(baris)); print(f"total {t + offset:.1f}s")
