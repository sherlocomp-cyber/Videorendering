#!/usr/bin/env python3
"""periksa.py <proyek>  -- uji mutu video jadi: ukuran, volume, layar hitam, gambar beku.
Membuat periksa.jpg (1 frame tiap 2 detik) dan awal.jpg (3 detik pertama). Baris MASALAH harus diperbaiki; CEK dilihat dulu."""
import json, math, os, re, subprocess, sys
from umum import baca, jalan, durasi, punya_audio, gerbang
P = os.path.abspath(sys.argv[1]); d = baca(P); f = f"{P}/out/video-final.mp4"
if not os.path.exists(f): sys.exit("belum ada out/video-final.mp4")
def log(*args): return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, *args, "-f", "null", "-"], capture_output=True, text=True).stderr
T = durasi(f); mb = os.path.getsize(f) / 1e6; hasil = []
wh = jalan(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", f]).strip()
harus = {"9:16": "1080x1920", "16:9": "1920x1080", "1:1": "1080x1080", "4:5": "1080x1350"}[d["format"]]
if wh != harus: hasil.append(f"MASALAH: ukuran {wh}, seharusnya {harus}")
batas = float(d.get("batasMB", 100))
if mb > batas: hasil.append(f"MASALAH: {mb:.0f} MB melewati batasMB {batas:.0f}, naikkan CRF")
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
# terlalu gelap: rata-rata terang (0-255) per setengah detik, di luar opening (bagian itu video brand)
awal_isi = float((d.get("intro") or {}).get("durasi") or 0) + float(d.get("sampul", 0.6) or 0)
terang = [(float(w), float(y)) for w, y in re.findall(r"pts_time:([\d.]+)[^\n]*\n[^\n]*YAVG=([\d.]+)", log("-an", "-vf", "fps=2,signalstats,metadata=print:key=lavfi.signalstats.YAVG"))]
gelap = [w for w, y in terang if w >= awal_isi and y < 130]
if gelap and d.get("sinema", True) is not False:
    hasil.append(f"CEK: {len(gelap)} sampel terlalu gelap, mulai detik {', '.join(f'{w:.1f}' for w in gelap[:6])} (periksa gambar/klip pengguna dan custom.tsx)")
v = log("-an", "-vf", "freezedetect=n=0.001:d=3")
for s, dur in zip(re.findall(r"freeze_start: ([\d.]+)", v), re.findall(r"freeze_duration: ([\d.]+)", v) + ["sampai akhir"] * 99):
    hasil.append(f"CEK: gambar diam mulai {float(s):.1f}s ({dur}), tambah gerak atau pecah adegan")
if os.path.exists(f"{P}/PRODUKSI.md"):  # bagian "Kritik setelah render" memang diisi sesudah render
    kurang = gerbang(open(f"{P}/PRODUKSI.md", encoding="utf-8").read())
    if kurang: hasil.append(f"MASALAH: PRODUKSI.md bagian {kurang} belum diisi, gerbang produksi belum lolos")
n = math.ceil(T / 2); kol = min(6, n)
jalan(["ffmpeg", "-v", "error", "-y", "-i", f, "-vf", f"fps=1/2,scale=200:-2,tile={kol}x{math.ceil(n/kol)}:padding=4", "-frames:v", "1", f"{P}/periksa.jpg"])
jalan(["ffmpeg", "-v", "error", "-y", "-t", "3", "-i", f, "-vf", "fps=2,scale=200:-2,tile=6x1:padding=4", "-frames:v", "1", f"{P}/awal.jpg"])
print(f"{wh} | {T:.1f}s | {mb:.1f} MB | {keras} LUFS")
print("\n".join(hasil) if hasil else "LULUS: tidak ada masalah terukur")
