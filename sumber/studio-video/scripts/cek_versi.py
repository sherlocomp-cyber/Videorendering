#!/usr/bin/env python3
"""cek_versi.py  -- samakan versi skill terpasang dengan repo Videorendering.
Kode keluar: 0 sama (atau lebih baru), 2 ketinggalan, 3 tidak bisa diperiksa."""
import os, sys, urllib.request

REPO = "https://github.com/sherlocomp-cyber/Videorendering"
SUMBER = "https://raw.githubusercontent.com/sherlocomp-cyber/Videorendering/main/sumber/studio-video/VERSI"
UNDUH = f"{REPO}/releases/download/skill-terbaru/studio-video.skill"

def angka(t):
    return tuple(int(x) for x in t.strip().lstrip("v").split("."))

akun = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "VERSI")).read().strip()
try:
    with urllib.request.urlopen(SUMBER, timeout=20) as r:
        repo = r.read().decode().strip()
    lama = angka(akun) < angka(repo)
except Exception as e:
    print(f"TIDAK BISA DIPERIKSA (akun v{akun}): {e}\nUnduh versi terbaru: {UNDUH}")
    sys.exit(3)
if lama:
    print(f"KETINGGALAN: akun v{akun}, repo v{repo}\nUnduh: {UNDUH}")
    sys.exit(2)
print(f"SESUAI: akun v{akun}, repo v{repo}")
