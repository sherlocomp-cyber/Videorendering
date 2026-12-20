#!/usr/bin/env python3
"""rapikan_aset.py  -- samakan volume aset audio brand dan kecilkan logo (aman dijalankan berulang).
Sasaran: musik -20 LUFS, suasana (amb-*) -24 LUFS, efek >=1 detik -18 LUFS, efek pendek puncak -3 dBFS.
Semua diberi fade pendek anti-klik. Dijalankan oleh workflow render.yml sebelum render (hasilnya tidak di-commit).
Lokal: python scripts/rapikan_aset.py  (mengubah brand/audio di tempat; Git bisa mengembalikannya)."""
import glob, os, re, subprocess, sys
BRAND = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "brand")
def ff(*a):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *a], capture_output=True, text=True)
    if r.returncode: sys.exit("GAGAL ffmpeg: " + r.stderr[-800:])
    return r.stderr
def info(f):
    k = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=channels", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.split()
    return float(k[-1]), int(k[0].split(",")[0])
def puncak(f):
    t = ff("-i", f, "-af", "volumedetect", "-f", "null", "-"); return float(re.search(r"max_volume: (-?[\d.]+) dB", t)[1])
def fade(d, awal=0.004, akhir=0.03): return f"afade=t=in:d={awal},afade=t=out:st={max(d-akhir,0):.3f}:d={akhir}"
PENANDA = f"{BRAND}/audio/.dirapikan"
cap = lambda f: f"{os.path.basename(f)}:{os.path.getsize(f)}:{int(os.path.getmtime(f))}"
sudah = set(open(PENANDA).read().split()) if os.path.exists(PENANDA) else set()
n = 0
for f in sorted(glob.glob(f"{BRAND}/audio/*.mp3")):
    if cap(f) in sudah: continue  # sudah dirapikan, jangan kodekan ulang (mp3 turun mutu tiap kali)
    nama = os.path.basename(f); d, ch = info(f); tmp = f + ".tmp.mp3"
    if nama.startswith("musik-"):   af = f"loudnorm=I=-20:TP=-2:LRA=9,aresample=44100,{fade(d, 0.02, 0.05)}"
    elif nama.startswith("amb-"):   af = f"loudnorm=I=-24:TP=-3:LRA=7,aresample=44100,{fade(d, 0.02, 0.05)}"
    elif d >= 1.0:                  af = f"loudnorm=I=-18:TP=-2:LRA=9,aresample=44100,{fade(d)}"
    else:                           af = f"volume={-3 - puncak(f):.2f}dB,{fade(d, 0.002, 0.02)}"  # efek pendek: normalisasi puncak
    ff("-i", f, "-af", af, "-ac", str(ch), "-ar", "44100", "-c:a", "libmp3lame", "-q:a", "3", "-map_metadata", "-1", tmp)
    os.replace(tmp, f); n += 1
open(PENANDA, "w").write("\n".join(cap(f) for f in sorted(glob.glob(f"{BRAND}/audio/*.mp3"))))
print(f"{n} file audio dirapikan")
logo = f"{BRAND}/logo-sherlocomp.png"
try: from PIL import Image
except ImportError: Image = None  # tanpa Pillow: lewati logo, audio tetap dirapikan
if os.path.exists(logo) and Image:
    a = os.path.getsize(logo); im = Image.open(logo); im.save(logo + ".t", "PNG", optimize=True, compress_level=9)
    if os.path.getsize(logo + ".t") < a: os.replace(logo + ".t", logo)
    else: os.remove(logo + ".t")
    print(f"logo {a/1e3:.0f} KB -> {os.path.getsize(logo)/1e3:.0f} KB")
