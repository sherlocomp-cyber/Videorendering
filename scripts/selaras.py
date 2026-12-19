#!/usr/bin/env python3
"""selaras.py <proyek> [--rentang 0.9] [--tulis]
Merapatkan pergantian adegan ke awal kalimat/frasa di captions.json (dari waktu.py), supaya gambar baru
muncul tepat saat narator mulai membahasnya. Tanpa --tulis hanya melaporkan. Aman dijalankan berulang."""
import argparse, json, os
from umum import baca, durasi
import sinkron
ap = argparse.ArgumentParser(); ap.add_argument("proyek"); ap.add_argument("--rentang", type=float, default=0.9); ap.add_argument("--tulis", action="store_true")
a = ap.parse_args(); P = os.path.abspath(a.proyek); d = baca(P)
try: caps = json.load(open(f"{P}/src/captions.json", encoding="utf-8"))
except OSError: raise SystemExit("belum ada src/captions.json; jalankan waktu.py dulu")
if not caps: raise SystemExit("captions.json kosong")
batas = sinkron.batas_frasa(caps); ad = d["adegan"]; ubah = 0
for i in range(1, len(ad)):
    t0 = ad[i]["mulai"]; c = sinkron.terdekat(t0, batas, a.rentang)
    if not c: print(f"adegan {i}: mulai {t0:.2f}s, tidak ada batas frasa dalam +-{a.rentang}s (biarkan)"); continue
    t, k = c
    t = round(t, 2)
    if abs(t - t0) < 0.04: continue
    # jaga durasi minimum 1,2 dtk untuk adegan sebelum dan sesudahnya
    if t - ad[i - 1]["mulai"] < 1.2 or ad[i]["selesai"] - t < 1.2 and i < len(ad) - 1: print(f"adegan {i}: {t0:.2f}s -> {t:.2f}s dilewati (adegan jadi < 1,2 dtk)"); continue
    print(f"adegan {i}: {t0:.2f}s -> {t:.2f}s ({'awal kalimat' if k == 2 else 'awal frasa'}, geser {t - t0:+.2f}s)")
    ad[i]["mulai"] = t; ad[i - 1]["selesai"] = t; ubah += 1
akhir_suara = caps[-1]["endMs"] / 1000
if ad[-1]["selesai"] < akhir_suara + 0.5:
    print(f"adegan terakhir diperpanjang ke {akhir_suara + 0.8:.2f}s (suara berakhir {akhir_suara:.2f}s)"); ad[-1]["selesai"] = round(akhir_suara + 0.8, 2); ubah += 1
if d.get("narasi") and os.path.exists(f"{P}/public/{d['narasi']}"):
    dn = durasi(f"{P}/public/{d['narasi']}")
    if ad[-1]["selesai"] < dn + 0.1: ad[-1]["selesai"] = round(dn + 0.6, 2); print(f"adegan terakhir mengikuti panjang narasi {dn:.2f}s"); ubah += 1
if a.tulis and ubah:
    json.dump(d, open(f"{P}/src/proyek.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1); print(f"{ubah} perubahan ditulis ke src/proyek.json")
elif ubah: print(f"{ubah} perubahan diusulkan; jalankan lagi dengan --tulis")
else: print("pergantian adegan sudah selaras dengan suara")
