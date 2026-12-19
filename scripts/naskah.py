#!/usr/bin/env python3
"""naskah.py <proyek>  -- mode tanpa audio. Atur waktu tiap adegan dari bidang "vo" (dan "durasi" minimum),
lalu tulis out/naskah-suara.txt berstempel waktu untuk direkam manual di aplikasi medsos."""
import json, os, sys
from umum import baca
P = os.path.abspath(sys.argv[1]); d = baca(P); t = 0.0
for a in d["adegan"]:
    layar = " ".join(str(a.get(k, "")) for k in ("teks", "sub", "salah", "benar", "rahasia", "kesimpulan")) + " " + " ".join(a.get("butir", []))
    perlu = max(len(a.get("vo", "").split()) / 2.2 + 0.5, len(layar.split()) / 3 + 1, a.get("durasi", 5 if a.get("jenis") == "tebak" else 2))
    a["mulai"], a["selesai"] = round(t, 1), round(t + perlu, 1); t = a["selesai"]
offset = 0  # opening di awal menggeser rekaman suara; opening di akhir tidak
if d.get("intro") and d["intro"].get("posisi", "awal") == "awal":
    from umum import durasi
    it = d["intro"]
    offset = it.get("durasi") or durasi(os.path.join(P, "public", it["file"])) - it.get("mulai", 0)
json.dump(d, open(f"{P}/src/proyek.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
os.makedirs(f"{P}/out", exist_ok=True)
jam = lambda s: f"{int(s)//60:02}:{int(s)%60:02}"
baris = [f"[{jam(a['mulai']+offset)}-{jam(a['selesai']+offset)}] {a['vo']}" for a in d["adegan"] if a.get("vo")]
open(f"{P}/out/naskah-suara.txt", "w", encoding="utf-8").write("\n".join(baris) + "\n")
print("\n".join(baris)); print(f"total {t + offset:.1f}s")
