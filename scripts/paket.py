#!/usr/bin/env python3
"""paket.py <proyek> <keluaran.zip> [--tanpa-segmen]  -- paket lanjut untuk chat/akun lain.
Dipecah otomatis (.001, .002) bila > 29 MB. Gabung lagi: cat paket.zip.* > paket.zip"""
import os, sys, zipfile
P, Z = sys.argv[1], sys.argv[2]
cat = os.path.join(P, "CATATAN.md")
if os.path.exists(cat):  # prompt siap tempel untuk chat/akun berikutnya
    isi = open(cat, encoding="utf-8").read().strip()
    prompt = ("Lanjutkan proyek video dari paket-lanjut.zip yang saya lampirkan (skill studio-video). "
              "Jangan brainstorming ulang. Bila skill belum terpasang: unzip, jalankan python scripts/siapkan.py ., "
              "baca CATATAN.md, sebut posisi dalam 2 kalimat, lalu kerjakan \"Langkah berikutnya\". "
              "Hemat kuota: render per potongan, perbaiki hanya yang terbesar.\n\nPosisi terakhir (dari CATATAN.md):\n" + isi + "\n")
    open(os.path.join(P, "PROMPT-LANJUT.txt"), "w", encoding="utf-8").write(prompt)
    print("prompt lanjut:", os.path.join(P, "PROMPT-LANJUT.txt"))
lewati = {"node_modules", ".bundle", ".cek", "__pycache__"}
with zipfile.ZipFile(Z, "w", zipfile.ZIP_DEFLATED) as z:
    for akar, dirs, files in os.walk(P):
        dirs[:] = [d for d in dirs if d not in lewati and not ("--tanpa-segmen" in sys.argv and d == "segmen")]
        for f in files:
            if f in ("video-final.mp4", "isi.mp4", "dasar.mp4", "sampul.png"): continue
            z.write(os.path.join(akar, f), os.path.relpath(os.path.join(akar, f), P))
batas = 29_000_000
if os.path.getsize(Z) <= batas: print("paket:", Z); sys.exit()
with open(Z, "rb") as f:
    i = 1
    while blok := f.read(batas):
        open(f"{Z}.{i:03}", "wb").write(blok); print("paket:", f"{Z}.{i:03}"); i += 1
os.remove(Z)
