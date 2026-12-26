#!/usr/bin/env python3
"""bangun.py impor|paket
  impor  bongkar .skill terbaru di skill/ menjadi sumber/studio-video (menimpa)
  paket  periksa sumber/studio-video lalu bungkus menjadi dist/studio-video.skill dan .zip"""
import json, os, shutil, sys, tempfile, zipfile
from skill import daftar

S = "sumber/studio-video"

def versi(d):
    try: return tuple(int(x) for x in open(f"{d}/VERSI").read().strip().lstrip("v").split("."))
    except Exception: return ()

def impor():
    fs = daftar()
    if not fs: sys.exit("::error::tidak ada .skill di skill/")
    t = tempfile.mkdtemp()
    with zipfile.ZipFile(fs[-1]) as z: z.extractall(t)  # zipfile membuang '..' dan jalur absolut
    akar = [r for r, _, fl in os.walk(t) if "SKILL.md" in fl]
    if not akar: sys.exit("::error::SKILL.md tidak ditemukan")
    a = min(akar, key=len)
    if os.path.isdir(S) and versi(a) < versi(S):
        sys.exit(f"::error::{fs[-1]} lebih lama {versi(a)} dari sumber {versi(S)}; tidak ditimpa")
    shutil.rmtree(S, ignore_errors=True)
    shutil.copytree(a, S)
    print("diimpor:", fs[-1], versi(S))

def paket():
    teks = open(f"{S}/SKILL.md", encoding="utf-8").read()
    if not teks.startswith("---") or "name:" not in teks or "description:" not in teks:
        sys.exit("::error::frontmatter SKILL.md rusak")
    berkas = []
    for r, ds, fl in os.walk(S):
        ds[:] = [d for d in ds if d not in ("__pycache__", "node_modules")]
        for f in fl:
            p = os.path.join(r, f)
            if f.endswith(".py"): compile(open(p, encoding="utf-8").read(), p, "exec")
            if f.endswith(".json"): json.load(open(p, encoding="utf-8"))
            berkas.append(p)
    os.makedirs("dist", exist_ok=True)
    with zipfile.ZipFile("dist/studio-video.skill", "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(berkas): z.write(p, os.path.relpath(p, "sumber"))
    shutil.copy("dist/studio-video.skill", "dist/studio-video.zip")
    print(f"{len(berkas)} berkas, versi {versi(S)}")

if __name__ == "__main__":
    {"impor": impor, "paket": paket}[sys.argv[1]]()
