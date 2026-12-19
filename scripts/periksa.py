#!/usr/bin/env python3
"""periksa.py <proyek>  -- uji mutu video jadi: ukuran, volume, layar hitam, gambar beku.
Membuat periksa.jpg (1 frame tiap 2 detik) dan awal.jpg (3 detik pertama). Baris MASALAH harus diperbaiki; CEK dilihat dulu."""
import json, math, os, re, subprocess, sys
from umum import baca, jalan, durasi, punya_audio
P = os.path.abspath(sys.argv[1]); d = baca(P); f = f"{P}/out/video-final.mp4"
if not os.path.exists(f): sys.exit("belum ada out/video-final.mp4")
def log(*args): return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, *args, "-f", "null", "-"], capture_output=True, text=True).stderr
T = durasi(f); mb = os.path.getsize(f) / 1e6; hasil = []
wh = jalan(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", f]).strip()
harus = {"9:16": "1080x1920", "16:9": "1920x1080", "1:1": "1080x1080", "4:5": "1080x1350"}[d["format"]]
if wh != harus: hasil.append(f"MASALAH: ukuran {wh}, seharusnya {harus}")
if mb > 30: hasil.append(f"MASALAH: {mb:.0f} MB, naikkan CRF")
keras = None
if punya_audio(f):
    a = log("-vn", "-af", "ebur128=peak=true").split("Summary:")[-1]
    i = re.search(r"I:\s+(-?[\d.]+) LUFS", a); p = re.search(r"Peak:\s+(-?[\d.]+) dBFS", a)
    keras = float(i[1]) if i else None
    if keras is not None and keras > -60:
        if abs(keras + 14) > 2.5: hasil.append(f"CEK: volume {keras} LUFS (sasaran -14)")
        if p and float(p[1]) > -0.5: hasil.append(f"MASALAH: suara pecah, puncak {p[1]} dBFS")
    elif d.get("narasi") or d.get("musik"): hasil.append("MASALAH: video nyaris tanpa suara")
for m in re.finditer(r"black_start:([\d.]+) black_end:([\d.]+)", log("-an", "-vf", "blackdetect=d=0.4:pix_th=0.05")):
    hasil.append(f"CEK: layar gelap {float(m[1]):.1f}-{float(m[2]):.1f}s (wajar bila bagian opening)")
v = log("-an", "-vf", "freezedetect=n=0.001:d=3")
starts = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", v)]
durations = [float(x) for x in re.findall(r"freeze_duration: ([\d.]+)", v)]
for idx, start in enumerate(starts):
    dur = f"{durations[idx]:.1f}s" if idx < len(durations) else "sampai akhir"
    hasil.append(f"CEK: gambar diam mulai {start:.1f}s ({dur}), tambah gerak atau pecah adegan")

# ritme: jumlah pergantian visual dan celah terpanjang tanpa perubahan berarti
mentah = [float(x) for x in re.findall(r"pts_time:([\d.]+)", log("-an", "-vf", "select='gt(scene,0.08)',showinfo"))]
cuts = []  # rembesan + freeze satu adegan memicu beberapa kejadian: gabung yang berdekatan (< 1.5 dtk)
for x in mentah:
    if not cuts or x - cuts[-1] > 1.5: cuts.append(x)
tt = [0.0] + cuts + [T]; celah = max(b - a for a, b in zip(tt, tt[1:]))
if T > 20 and len(cuts) / T * 60 < 8: hasil.append(f"CEK: hanya {len(cuts)} pergantian visual ({len(cuts)/T*60:.0f}/menit); ritme lambat, pendekkan adegan atau tambah gerak")
if celah > 8: hasil.append(f"CEK: celah terpanjang tanpa pergantian visual {celah:.1f}s")
if punya_audio(f):
    hn = re.search(r"silence_start: ([\d.]+)", log("-vn", "-t", "4", "-af", "silencedetect=noise=-45dB:d=1.5"))
    if hn and float(hn[1]) < 0.5: hasil.append("CEK: hening > 1.5 dtk di awal video; hook tanpa suara membuat penonton menggulir")
intro = d.get("intro")
if intro and intro.get("posisi", "awal") == "awal" and d["format"] in ("9:16", "4:5"):
    hasil.append("CEK: opening di awal menunda isi/hook ±%.0f dtk; untuk TikTok/Reels coba intro.posisi 'akhir'" % (intro.get("durasi") or 3))
if os.path.exists(f"{P}/PRODUKSI.md") and "BELUM" in open(f"{P}/PRODUKSI.md", encoding="utf-8").read():
    hasil.append("MASALAH: PRODUKSI.md masih berisi BELUM, gerbang produksi belum lolos")
n = math.ceil(T / 2); kol = min(6, n)
jalan(["ffmpeg", "-v", "error", "-y", "-i", f, "-vf", f"fps=1/2,scale=200:-2,tile={kol}x{math.ceil(n/kol)}:padding=4", "-frames:v", "1", f"{P}/periksa.jpg"])
jalan(["ffmpeg", "-v", "error", "-y", "-t", "3", "-i", f, "-vf", "fps=2,scale=200:-2,tile=6x1:padding=4", "-frames:v", "1", f"{P}/awal.jpg"])
print(f"{wh} | {T:.1f}s | {mb:.1f} MB | {keras} LUFS")
print("\n".join(hasil) if hasil else "LULUS: tidak ada masalah terukur")
