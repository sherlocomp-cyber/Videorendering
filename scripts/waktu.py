#!/usr/bin/env python3
"""waktu.py <proyek> <transkrip.txt|.srt|.vtt> [--audio narasi.mp3] [--durasi detik] [--geser ms]
Membuat src/captions.json dan mencetak daftar kalimat beserta waktunya (bahan storyboard).
SRT/VTT dan baris [mm:ss] dipakai sebagai patokan (dirapikan ke audio bila --audio diberikan).
Teks polos + audio: kata diselaraskan ke suara (jangkar jeda + suku kata + lembah energi; lihat sinkron.py).
Teks polos tanpa audio: perkiraan kasar. SRT berwaktu kata dari CapCut/Whisper tetap yang paling tepat."""
import argparse, json, os, re
from umum import durasi
import sinkron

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

ap = argparse.ArgumentParser()
ap.add_argument("proyek"); ap.add_argument("transkrip"); ap.add_argument("--audio"); ap.add_argument("--durasi", type=float)
ap.add_argument("--geser", type=float, default=0, help="geser semua caption (ms); negatif = lebih awal")
a = ap.parse_args()
isi = open(a.transkrip, encoding="utf-8-sig").read().replace("\r", "")
blok = blok_berwaktu(isi)
kata, lap = [], {}
if blok:
    if a.audio:
        env = sinkron.siapkan_env(a.audio)
        for s, e, teks in blok: kata += sinkron.selaraskan_cue(teks.split(), s, e, env)
        mode = "waktu dari transkrip, dirapikan ke audio"
    else:
        for s, e, teks in blok: kata += sinkron.bagi_perkiraan(teks.split(), s, e)
        mode = "waktu dari transkrip (cue dibagi menurut suku kata)"
else:
    w = isi.split()
    if a.audio:
        kata, lap = sinkron.selaraskan_naskah(w, a.audio)
        mode = f"DISELARASKAN ke audio (keyakinan {lap['keyakinan']}, jangkar jeda {lap['batas_cocok_tanda_baca']})"
    else:
        d = a.durasi or sum(sinkron.bobot(x) for x in w) * 0.17
        kata, mode = sinkron.bagi_perkiraan(w, 0.0, d), "PERKIRAAN tanpa audio (kasar)"
g = a.geser / 1000
caps = [{"text": k, "startMs": max(0, round((s + g) * 1000)), "endMs": max(1, round((e + g) * 1000)), "timestampMs": None, "confidence": None} for k, s, e in kata]
json.dump(caps, open(os.path.join(a.proyek, "src", "captions.json"), "w", encoding="utf-8"), ensure_ascii=False)
print(f"{len(caps)} kata | {mode}" + (f" | audio {durasi(a.audio):.1f}s" if a.audio else ""))
if lap.get("keyakinan") == "rendah" or (not blok and not a.audio):
    print("CATATAN: sinkron caption hanya perkiraan; minta SRT dari CapCut/Whisper untuk hasil tepat per kata.")
kal, mulai = [], None
for k, s, e in kata:
    mulai = s if mulai is None else mulai
    kal.append(k)
    if re.search(r"[.!?؟]$", k) or len(kal) >= 18:
        print(f"{mulai:6.1f}-{e:6.1f}  {' '.join(kal)}"); kal, mulai = [], None
if kal: print(f"{mulai:6.1f}-{kata[-1][2]:6.1f}  {' '.join(kal)}")
