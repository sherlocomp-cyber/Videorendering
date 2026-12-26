#!/usr/bin/env python3
"""ketukan.py <proyek>  -- geser pergantian adegan ke ketukan musik bawaan (hanya tanpa narasi)."""
import json, os, sys
from umum import baca
BPM = {"musik-misteri.mp3": 66, "musik-investigasi.mp3": 100, "musik-tegang.mp3": 80, "musik-klimaks.mp3": 92, "musik-baker-street.mp3": 84, "musik-penyelidikan.mp3": 96, "musik-kabut-london.mp3": 66}
P = os.path.abspath(sys.argv[1]); d = baca(P)
if d.get("narasi"): sys.exit("ada narasi: waktu adegan mengikuti suara, tidak digeser")
if d.get("musik") not in BPM: sys.exit("pakai salah satu musik bawaan: " + ", ".join(BPM))
b = 60 / BPM[d["musik"]]; t = 0.0
for a in d["adegan"]:
    # dibulatkan ke atas agar waktu baca tidak berkurang
    n = max(2, int((a["selesai"] - a["mulai"]) / b + 0.999))
    a["mulai"] = round(t, 3); t += n * b; a["selesai"] = round(t, 3)
json.dump(d, open(f"{P}/src/proyek.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(d['adegan'])} adegan pas ketukan {BPM[d['musik']]} BPM, total {t:.1f}s")
