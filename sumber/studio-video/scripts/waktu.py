#!/usr/bin/env python3
"""waktu.py <proyek> <transkrip.txt|.srt|.vtt> [--audio narasi.mp3] [--durasi detik]
Membuat src/captions.json dan mencetak daftar kalimat beserta waktunya (bahan storyboard).
SRT/VTT dan baris [mm:ss] dipakai apa adanya; teks polos diperkirakan dari jeda audio."""
import argparse, json, os, re
from umum import durasi, jalan
from pilih import saran
import subprocess

def detik(s):
    b = [float(x) for x in s.replace(",", ".").split(":")]
    return sum(v * 60 ** i for i, v in enumerate(reversed(b)))

def blok_berwaktu(isi):
    hasil = []
    m = list(re.finditer(r"([\d:.,]+)\s*-->\s*([\d:.,]+)[^\n]*\n(.*?)(?=\n\s*\n|\Z)", isi, re.S))
    if m:
        return [(detik(x[1]), detik(x[2]), " ".join(re.sub(r"<[^>]+>", "", x[3]).split())) for x in m]
    cap = r"^\s*[\[\(]?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)[\]\)]?[\s\-–]*"
    m = list(re.finditer(cap, isi, re.M))
    for i, x in enumerate(m):
        teks = " ".join(isi[x.end(): m[i + 1].start() if i + 1 < len(m) else len(isi)].split())
        if teks: hasil.append([detik(x[1]), None, teks])
    for i, h in enumerate(hasil):
        h[1] = hasil[i + 1][0] if i + 1 < len(hasil) else h[0] + max(1.5, len(h[2].split()) / 2.4)
    return [tuple(h) for h in hasil]

def bersuara(audio):
    r = subprocess.run(["ffmpeg", "-i", audio, "-af", "silencedetect=noise=-35dB:d=0.3", "-f", "null", "-"], capture_output=True, text=True)
    total, t, seg = durasi(audio), 0.0, []
    for jenis, v in re.findall(r"silence_(start|end): (-?[\d.]+)", r.stderr):
        v = max(0.0, float(v))
        if jenis == "start":
            if v - t > 0.1: seg.append((t, v))
            t = total
        else: t = v
    if total - t > 0.1: seg.append((t, total))
    return seg or [(0.0, total)]

def bagi(kata, seg):
    """Sebar kata ke potongan bersuara menurut panjang huruf (waktu diam dilewati)."""
    bobot = [len(k) + 2 + (4 if re.search(r"[.!?,;:؟،]$", k) else 0) for k in kata]
    bicara, total = sum(b - a for a, b in seg), sum(bobot)
    def asli(x, awal):
        for a, b in seg:
            d = b - a
            if x < d - 1e-6 or (not awal and x <= d + 1e-6): return a + x
            x -= d
        return seg[-1][1]
    hasil, jum = [], 0
    for k, w in zip(kata, bobot):
        s = asli(jum / total * bicara, True); jum += w
        hasil.append((k, s, asli(jum / total * bicara, False)))
    return hasil

ap = argparse.ArgumentParser()
ap.add_argument("proyek"); ap.add_argument("transkrip"); ap.add_argument("--audio"); ap.add_argument("--durasi", type=float)
a = ap.parse_args()
isi = open(a.transkrip, encoding="utf-8-sig").read().replace("\r", "")
blok = blok_berwaktu(isi)
kata = []
if blok:
    for s, e, teks in blok: kata += bagi(teks.split(), [(s, e)])
    mode = "waktu dari transkrip"
else:
    w = isi.split()
    if a.audio: seg, mode = bersuara(a.audio), "PERKIRAAN dari jeda audio"
    else:
        d = a.durasi or len(w) / 2.4
        seg, mode = [(0, d)], "PERKIRAAN tanpa audio"
    kata = bagi(w, seg)
caps = [{"text": k, "startMs": round(s * 1000), "endMs": round(e * 1000), "timestampMs": None, "confidence": None} for k, s, e in kata]
json.dump(caps, open(os.path.join(a.proyek, "src", "captions.json"), "w", encoding="utf-8"), ensure_ascii=False)
print(f"{len(caps)} kata | {mode}" + (f" | audio {durasi(a.audio):.1f}s" if a.audio else ""))
kal, mulai, daftar = [], None, []
for k, s, e in kata:
    mulai = s if mulai is None else mulai
    kal.append(k)
    if re.search(r"[.!?؟]$", k) or len(kal) >= 18:
        daftar.append((mulai, e, " ".join(kal))); kal, mulai = [], None
if kal: daftar.append((mulai, kata[-1][2], " ".join(kal)))
pendek = not daftar or daftar[-1][1] <= 90
for (s, e, teks), jenis in zip(daftar, saran([x[2] for x in daftar], pendek)):
    print(f"{s:6.1f}-{e:6.1f}  {teks}" + (f"  -> {jenis}" if jenis else ""))
print("Tanda -> hanya usulan jenis adegan; periksa maknanya. Tanpa tanda: pilih dari tabel storyboard.md.")
